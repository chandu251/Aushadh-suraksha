import { ANNEXURE_D_INGREDIENTS, CDSCO_GUIDANCE_REFERENCE } from '../data/annexureD';
import { MEDICINE_DATABASE } from '../data/medicines';
import {
  ActiveIngredientEntry,
  AutocompleteSuggestion,
  CdscoDisposalClass,
  MedicineRecord,
  SearchResult,
} from '../types/medicine';

const HAZARD_CLASS_PRIORITY: CdscoDisposalClass[] = [
  'annexure_d_flush',
  'cytotoxic',
  'controlled_non_flush',
  'anti_infective',
  'aerosol_inhaler',
  'injectable_ampoule',
  'liquids_syrups',
  'antiseptic_topical',
  'solids_semisolids',
];

function inferCombinationCdscoClass(
  ingredients: ActiveIngredientEntry[],
  matchedAnnexureD: string[]
): CdscoDisposalClass {
  if (matchedAnnexureD.length > 0) {
    return 'annexure_d_flush';
  }

  const foundClasses = new Set<CdscoDisposalClass>();
  for (const ing of ingredients) {
    const normIng = normalizeSearchText(ing.name);
    const singleMatch = MEDICINE_DATABASE.find(
      (record) =>
        record.verificationStatus === 'verified' &&
        record.activeIngredients.length === 1 &&
        [record.activeIngredients[0].name, ...(record.activeIngredients[0].synonyms ?? [])]
          .map(normalizeSearchText)
          .includes(normIng)
    );
    if (singleMatch) {
      foundClasses.add(singleMatch.cdscoClass);
      continue;
    }

    const anyMatch = MEDICINE_DATABASE.find(
      (record) =>
        record.verificationStatus === 'verified' &&
        record.activeIngredients.some((recIng) =>
          [recIng.name, ...(recIng.synonyms ?? [])].map(normalizeSearchText).includes(normIng)
        )
    );
    if (anyMatch) {
      foundClasses.add(anyMatch.cdscoClass);
    }
  }

  for (const cls of HAZARD_CLASS_PRIORITY) {
    if (foundClasses.has(cls)) {
      return cls;
    }
  }

  return 'solids_semisolids';
}

export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[®™]/g, '')
    .replace(/\bhcl\b/g, 'hydrochloride')
    .replace(/\bsulphate\b/g, 'sulfate')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Checks whether a single ingredient name or synonym matches one of the
 * 17 official CDSCO Annexure D ingredients. Returns the canonical Annexure D name or null.
 */
export function matchAnnexureDIngredient(ingredientText: string): string | null {
  const normalized = normalizeSearchText(ingredientText);
  if (!normalized) return null;

  for (const entry of ANNEXURE_D_INGREDIENTS) {
    const candidates = [entry.canonicalName, ...entry.aliases].map(normalizeSearchText);
    if (candidates.includes(normalized)) {
      return entry.canonicalName;
    }
  }
  return null;
}

/**
 * Checks an array of active ingredients against the 17 CDSCO Annexure D entries.
 */
export function findMatchedAnnexureDIngredients(
  ingredients: ActiveIngredientEntry[]
): string[] {
  const matched = new Set<string>();

  for (const ingredient of ingredients) {
    const candidates = [ingredient.name, ...(ingredient.synonyms ?? [])];
    for (const candidate of candidates) {
      const annexMatch = matchAnnexureDIngredient(candidate);
      if (annexMatch) {
        matched.add(annexMatch);
      }
    }
  }

  return Array.from(matched);
}

/**
 * Finds a single verified ingredient from our central database by name or synonym.
 */
function findKnownIngredient(rawPart: string): ActiveIngredientEntry | null {
  const normalized = normalizeSearchText(rawPart);
  if (!normalized) return null;

  // Strip trailing dosage numbers like "500mg" or "37.5 mg" for ingredient-level matching
  const withoutDose = normalized.replace(/\b\d+(\.\d+)?\s*(mg|mcg|ml|g|iu|%)\b/g, '').trim();
  const candidatesToTest = [normalized, withoutDose].filter(Boolean);

  for (const candidate of candidatesToTest) {
    // 1. Check Annexure D list directly
    const annexMatch = matchAnnexureDIngredient(candidate);
    if (annexMatch) {
      return { name: annexMatch };
    }

    // 2. Check all active ingredients in MEDICINE_DATABASE
    for (const med of MEDICINE_DATABASE) {
      for (const ing of med.activeIngredients) {
        const names = [ing.name, ...(ing.synonyms ?? [])].map(normalizeSearchText);
        if (names.includes(candidate)) {
          return { name: ing.name, salt: ing.salt, synonyms: ing.synonyms };
        }
      }
    }
  }

  return null;
}

function buildResultFromRecord(
  query: string,
  record: MedicineRecord,
  matchType: SearchResult['matchType'],
  matchedBrandName?: string
): SearchResult {
  if (record.verificationStatus === 'requires_verification' || record.activeIngredients.length === 0) {
    return {
      query,
      category: 'requires_verification',
      cdscoClass: 'unconfirmed',
      medicineName: matchedBrandName || record.brandNames[0] || record.genericName,
      genericName: record.genericName,
      activeIngredients: record.activeIngredients,
      matchedAnnexureDIngredients: [],
      dosageForm: record.dosageForm,
      dosageFormKey: record.dosageFormKey,
      isCombination: false,
      source: record.source,
      lastVerified: record.lastVerified,
      verificationNote: record.ambiguousNote,
      matchType: 'ambiguous_brand',
    };
  }

  const matchedAnnexureD = findMatchedAnnexureDIngredients(record.activeIngredients);
  const category = matchedAnnexureD.length > 0 ? 'annexure_d' : 'not_annexure_d';

  const displayMedicineName =
    matchType === 'exact_brand' && matchedBrandName
      ? `${matchedBrandName} (${record.genericName})`
      : record.genericName;

  return {
    query,
    category,
    cdscoClass: matchedAnnexureD.length > 0 ? 'annexure_d_flush' : record.cdscoClass,
    medicineName: displayMedicineName,
    genericName: record.genericName,
    activeIngredients: record.activeIngredients,
    matchedAnnexureDIngredients: matchedAnnexureD,
    dosageForm: record.dosageForm,
    dosageFormKey: record.dosageFormKey,
    isCombination: record.activeIngredients.length > 1,
    knownBrands: record.brandNames,
    source: record.source,
    lastVerified: record.lastVerified,
    matchType,
  };
}

function stripDosagePrefixAndStrength(raw: string): {
  withoutPrefix: string;
  withoutPrefixAndStrength: string;
} {
  const withoutPrefix = normalizeSearchText(raw)
    .replace(
      /^(?:tab|tablet|tablets|cap|capsule|capsules|syp|syrup|inj|injection|oint|ointment|gel|drops|inhaler|rotacaps|respules|patch|cream|lotion|solution|susp|suspension)\.?\s+/i,
      ''
    )
    .trim();

  const withoutPrefixAndStrength = withoutPrefix
    .replace(/\b\d+(?:\.\d+)?\s*(?:mg|mcg|ug|ml|g|gm|iu|%)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  return { withoutPrefix, withoutPrefixAndStrength };
}

function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

function lookupExactRecord(
  query: string,
  candidateNorm: string
): SearchResult | null {
  if (!candidateNorm) return null;

  // 1. Exact Brand Name match
  for (const record of MEDICINE_DATABASE) {
    const matchedBrand = record.brandNames.find(
      (brand) => normalizeSearchText(brand) === candidateNorm
    );
    if (matchedBrand) {
      return buildResultFromRecord(query, record, 'exact_brand', matchedBrand);
    }
  }

  // 2. Exact Generic Name match
  for (const record of MEDICINE_DATABASE) {
    if (normalizeSearchText(record.genericName) === candidateNorm) {
      return buildResultFromRecord(query, record, 'exact_generic');
    }
  }

  // 3. Exact single Active Ingredient or Synonym match (prefer single-ingredient records first)
  for (const record of MEDICINE_DATABASE) {
    if (record.activeIngredients.length !== 1) continue;
    const ing = record.activeIngredients[0];
    const ingNames = [ing.name, ...(ing.synonyms ?? [])].map(normalizeSearchText);
    if (ingNames.includes(candidateNorm)) {
      return buildResultFromRecord(query, record, 'exact_ingredient');
    }
  }

  return null;
}

function findDoubtfulSuggestions(candidateNorm: string): string[] {
  if (!candidateNorm || candidateNorm.length < 4) return [];

  const matches: Array<{ label: string; score: number }> = [];
  const seen = new Set<string>();

  const addCandidate = (label: string, score: number) => {
    const key = label.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      matches.push({ label, score });
    }
  };

  for (const record of MEDICINE_DATABASE) {
    const normGeneric = normalizeSearchText(record.genericName);
    if (normGeneric.length >= 4) {
      if (normGeneric.startsWith(candidateNorm)) {
        addCandidate(record.genericName, 0);
      } else if (
        candidateNorm.length >= 5 &&
        Math.abs(normGeneric.length - candidateNorm.length) <= 2
      ) {
        const dist = editDistance(candidateNorm, normGeneric);
        if (dist <= 2) {
          addCandidate(record.genericName, dist);
        }
      }
    }

    for (const brand of record.brandNames) {
      const normBrand = normalizeSearchText(brand);
      if (normBrand.length < 4) continue;
      if (normBrand.startsWith(candidateNorm)) {
        addCandidate(brand, 0);
      } else if (
        candidateNorm.length >= 5 &&
        Math.abs(normBrand.length - candidateNorm.length) <= 2
      ) {
        const dist = editDistance(candidateNorm, normBrand);
        if (dist <= 2) {
          addCandidate(brand, dist);
        }
      }
    }
  }

  matches.sort((a, b) => a.score - b.score || a.label.localeCompare(b.label));
  return matches.slice(0, 5).map((m) => m.label);
}

/**
 * Searches the central medicine database by brand name, generic name, active ingredient,
 * salt/synonym, or combination string (e.g., "Tramadol + Paracetamol").
 * Never guesses or hallucinates an answer for unknown medicines.
 */
export function searchMedicine(rawQuery: string): SearchResult {
  const query = rawQuery.trim();
  const normalizedQuery = normalizeSearchText(query);
  const defaultSource = `${CDSCO_GUIDANCE_REFERENCE.documentTitle} (${CDSCO_GUIDANCE_REFERENCE.documentCode}, dated ${CDSCO_GUIDANCE_REFERENCE.publishedDate})`;

  if (!normalizedQuery) {
    return {
      query,
      category: 'requires_verification',
      cdscoClass: 'unconfirmed',
      medicineName: 'Unconfirmed Medicine',
      genericName: 'Unknown composition',
      activeIngredients: [],
      matchedAnnexureDIngredients: [],
      dosageForm: 'Not specified',
      dosageFormKey: 'unknown',
      isCombination: false,
      source: defaultSource,
      lastVerified: '2025-05-26',
      matchType: 'not_found',
    };
  }

  // 1-3. Exact Brand / Generic / Single Active Ingredient match
  const directMatch = lookupExactRecord(query, normalizedQuery);
  if (directMatch) {
    return directMatch;
  }

  // 4. Combination medicine parsing: split by '+', '/', '&', ',', or ' and '
  const comboParts = query
    .split(/\s*(?:\+|\/|&|,|\band\b)\s*/i)
    .map((part) => part.trim())
    .filter(Boolean);

  if (comboParts.length > 1) {
    const resolvedIngredients: ActiveIngredientEntry[] = [];
    let allResolved = true;

    for (const part of comboParts) {
      const known = findKnownIngredient(part);
      if (!known) {
        allResolved = false;
        break;
      }
      // Avoid duplicates
      if (!resolvedIngredients.some((item) => normalizeSearchText(item.name) === normalizeSearchText(known.name))) {
        resolvedIngredients.push(known);
      }
    }

    if (allResolved && resolvedIngredients.length > 0) {
      const matchedAnnexureD = findMatchedAnnexureDIngredients(resolvedIngredients);
      return {
        query,
        category: matchedAnnexureD.length > 0 ? 'annexure_d' : 'not_annexure_d',
        cdscoClass: inferCombinationCdscoClass(resolvedIngredients, matchedAnnexureD),
        medicineName: resolvedIngredients.map((i) => i.name).join(' + '),
        genericName: resolvedIngredients.map((i) => i.name).join(' + '),
        activeIngredients: resolvedIngredients,
        matchedAnnexureDIngredients: matchedAnnexureD,
        dosageForm: 'Combination formulation (check strip for exact form)',
        dosageFormKey: 'multiple',
        isCombination: resolvedIngredients.length > 1,
        source: defaultSource,
        lastVerified: '2025-05-26',
        matchType: 'combination_parsed',
      };
    }
  } else {
    // 5. Fallback for queries including dosage form prefixes ("Tab. Dolo 650") or strengths ("Metformin 500mg")
    const { withoutPrefix, withoutPrefixAndStrength } = stripDosagePrefixAndStrength(query);
    if (withoutPrefix && withoutPrefix !== normalizedQuery) {
      const prefixStrippedMatch = lookupExactRecord(query, withoutPrefix);
      if (prefixStrippedMatch) {
        return prefixStrippedMatch;
      }
    }
    if (withoutPrefixAndStrength && withoutPrefixAndStrength !== normalizedQuery) {
      const strengthStrippedMatch = lookupExactRecord(query, withoutPrefixAndStrength);
      if (strengthStrippedMatch) {
        return strengthStrippedMatch;
      }
    }

    const knownSingleWithDose = findKnownIngredient(withoutPrefix || query);
    if (knownSingleWithDose) {
      const matchingRecord = MEDICINE_DATABASE.find(
        (record) =>
          record.activeIngredients.length === 1 &&
          normalizeSearchText(record.activeIngredients[0].name) ===
            normalizeSearchText(knownSingleWithDose.name)
      );
      if (matchingRecord) {
        return buildResultFromRecord(query, matchingRecord, 'exact_ingredient');
      }
    }

    // 5b. Doubtful / close-spelling or partial prefix matches -> Orange verification card
    const suggestedMatches = findDoubtfulSuggestions(
      withoutPrefixAndStrength || withoutPrefix || normalizedQuery
    );
    if (suggestedMatches.length > 0) {
      return {
        query,
        category: 'requires_verification',
        cdscoClass: 'unconfirmed',
        medicineName: query,
        genericName: 'Composition could not be confirmed automatically',
        activeIngredients: [],
        matchedAnnexureDIngredients: [],
        dosageForm: 'Unconfirmed — check strip or select a match',
        dosageFormKey: 'unknown',
        isCombination: false,
        source: defaultSource,
        lastVerified: '2025-05-26',
        matchType: 'ambiguous_brand',
        suggestedMatches,
      };
    }
  }

  // 6. Do NOT guess or use AI fallback for unrecognized names -> Red card (not listed in CDSCO)
  return {
    query,
    category: 'requires_verification',
    cdscoClass: 'unconfirmed',
    medicineName: query,
    genericName: 'Composition could not be verified',
    activeIngredients: [],
    matchedAnnexureDIngredients: [],
    dosageForm: 'Unconfirmed',
    dosageFormKey: 'unknown',
    isCombination: false,
    source: defaultSource,
    lastVerified: '2025-05-26',
    matchType: 'not_found',
  };
}

/**
 * Generates patient-friendly autocomplete suggestions from brands, generics, and synonyms.
 */
export function getAutocompleteSuggestions(rawQuery: string, limit = 7): AutocompleteSuggestion[] {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return [];

  const suggestions: AutocompleteSuggestion[] = [];
  const seenLabels = new Set<string>();

  for (const record of MEDICINE_DATABASE) {
    const isDoubtful = record.verificationStatus === 'requires_verification';
    const isAnnexureD =
      !isDoubtful &&
      findMatchedAnnexureDIngredients(record.activeIngredients).length > 0;
    const isCombination = record.activeIngredients.length > 1;

    // Check brand names
    for (const brand of record.brandNames) {
      const normBrand = normalizeSearchText(brand);
      if (normBrand.includes(normalized)) {
        const key = `brand:${brand.toLowerCase()}`;
        if (!seenLabels.has(key)) {
          seenLabels.add(key);
          suggestions.push({
            id: `${record.id}-${brand}`,
            label: brand,
            sublabel: record.genericName,
            queryValue: brand,
            isAnnexureD,
            isCombination,
            isDoubtful,
          });
        }
      }
    }

    // Check generic name
    const normGeneric = normalizeSearchText(record.genericName);
    if (normGeneric.includes(normalized)) {
      const key = `generic:${record.genericName.toLowerCase()}`;
      if (!seenLabels.has(key)) {
        seenLabels.add(key);
        suggestions.push({
          id: `${record.id}-generic`,
          label: record.genericName,
          sublabel:
            record.brandNames.length > 0
              ? `Brands: ${record.brandNames.slice(0, 3).join(', ')}`
              : 'Active ingredient',
          queryValue: record.genericName,
          isAnnexureD,
          isCombination,
          isDoubtful,
        });
      }
    }

    // Check synonyms (e.g., Acetaminophen, Pethidine) on single-ingredient records
    if (record.activeIngredients.length === 1) {
      for (const ing of record.activeIngredients) {
        for (const syn of ing.synonyms ?? []) {
          if (
            normalizeSearchText(syn) !== normGeneric &&
            normalizeSearchText(syn).includes(normalized)
          ) {
            const key = `syn:${syn.toLowerCase()}`;
            if (!seenLabels.has(key)) {
              seenLabels.add(key);
              suggestions.push({
                id: `${record.id}-syn-${syn}`,
                label: `${syn} (${ing.name})`,
                sublabel: record.dosageForm,
                queryValue: ing.name,
                isAnnexureD,
                isCombination,
                isDoubtful,
              });
            }
          }
        }
      }
    }
  }

  // Sort startsWith matches ahead of substring matches
  suggestions.sort((a, b) => {
    const aStarts = normalizeSearchText(a.label).startsWith(normalized) ? 0 : 1;
    const bStarts = normalizeSearchText(b.label).startsWith(normalized) ? 0 : 1;
    if (aStarts !== bStarts) return aStarts - bStarts;
    return a.label.localeCompare(b.label);
  });

  return suggestions.slice(0, limit);
}
