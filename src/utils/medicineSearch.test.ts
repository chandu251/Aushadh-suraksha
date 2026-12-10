import test from 'node:test';
import assert from 'node:assert/strict';
import { ANNEXURE_D_INGREDIENTS } from '../data/annexureD';
import {
  getAutocompleteSuggestions,
  matchAnnexureDIngredient,
  searchMedicine,
} from './medicineSearch';

test('CDSCO Annexure D contains all 17 official active ingredients', () => {
  assert.equal(ANNEXURE_D_INGREDIENTS.length, 17);
  const requiredNames = [
    'Fentanyl',
    'Fentanyl Citrate',
    'Morphine Sulfate',
    'Buprenorphine',
    'Buprenorphine Hydrochloride',
    'Methylphenidate',
    'Meperidine Hydrochloride',
    'Diazepam',
    'Hydromorphone Hydrochloride',
    'Methadone Hydrochloride',
    'Hydrocodone Bitartrate',
    'Tapentadol',
    'Oxymorphone Hydrochloride',
    'Oxycodone',
    'Oxycodone Hydrochloride',
    'Sodium Oxybate',
    'Tramadol',
  ];

  for (const name of requiredNames) {
    assert.equal(
      matchAnnexureDIngredient(name),
      name,
      `Expected ${name} to match Annexure D`
    );
  }
});

test('Matches Annexure D ingredients by brand name, salt, and synonym', () => {
  const tramadol = searchMedicine('Tramadol');
  assert.equal(tramadol.category, 'annexure_d');
  assert.equal(tramadol.medicineName, 'Tramadol');
  assert.deepEqual(tramadol.matchedAnnexureDIngredients, ['Tramadol']);

  const durogesic = searchMedicine('Durogesic');
  assert.equal(durogesic.category, 'annexure_d');
  assert.equal(durogesic.medicineName, 'Durogesic (Fentanyl)');
  assert.deepEqual(durogesic.matchedAnnexureDIngredients, ['Fentanyl']);

  const pethidine = searchMedicine('Pethidine');
  assert.equal(pethidine.category, 'annexure_d');
  assert.deepEqual(pethidine.matchedAnnexureDIngredients, ['Meperidine Hydrochloride']);

  const calmpose = searchMedicine('Calmpose');
  assert.equal(calmpose.category, 'annexure_d');
  assert.equal(calmpose.medicineName, 'Calmpose (Diazepam)');
  assert.deepEqual(calmpose.matchedAnnexureDIngredients, ['Diazepam']);
});

test('Identifies non-Annexure D medicines accurately without suggesting flushing', () => {
  const dolo = searchMedicine('Dolo 650');
  assert.equal(dolo.category, 'not_annexure_d');
  assert.equal(dolo.matchedAnnexureDIngredients.length, 0);

  const augmentin = searchMedicine('Augmentin 625 Duo');
  assert.equal(augmentin.category, 'not_annexure_d');
  assert.equal(augmentin.isCombination, true);

  const acetaminophen = searchMedicine('Acetaminophen');
  assert.equal(acetaminophen.category, 'not_annexure_d');
});

test('Checks combination medicines ingredient-by-ingredient against Annexure D', () => {
  // Branded combination containing Tramadol + Paracetamol
  const ultracet = searchMedicine('Ultracet');
  assert.equal(ultracet.category, 'annexure_d');
  assert.equal(ultracet.isCombination, true);
  assert.deepEqual(ultracet.matchedAnnexureDIngredients, ['Tramadol']);

  // User-typed combination string containing an Annexure D ingredient + non-Annexure D ingredient
  const typedCombo = searchMedicine('Tramadol + Ibuprofen');
  assert.equal(typedCombo.category, 'annexure_d');
  assert.equal(typedCombo.isCombination, true);
  assert.deepEqual(typedCombo.matchedAnnexureDIngredients, ['Tramadol']);

  // User-typed combination string where NO ingredient is in Annexure D
  const safeCombo = searchMedicine('Paracetamol + Ibuprofen');
  assert.equal(safeCombo.category, 'not_annexure_d');
  assert.equal(safeCombo.isCombination, true);
});

test('Flags unknown or ambiguous medicines as requires_verification instead of guessing', () => {
  const unknown = searchMedicine('MysteryCure X99');
  assert.equal(unknown.category, 'requires_verification');
  assert.equal(unknown.matchType, 'not_found');

  const partialComboUnknown = searchMedicine('Tramadol + UnknownHerbX');
  assert.equal(partialComboUnknown.category, 'requires_verification');

  const ambiguousBrand = searchMedicine('Saridon');
  assert.equal(ambiguousBrand.category, 'requires_verification');
  assert.equal(ambiguousBrand.matchType, 'ambiguous_brand');
});

test('Autocomplete returns brand and generic suggestions while typing', () => {
  const tramResults = getAutocompleteSuggestions('tram');
  assert.ok(tramResults.some((s) => s.label === 'Tramadol'));
  assert.ok(tramResults.some((s) => s.label === 'Tramazac'));

  const doloResults = getAutocompleteSuggestions('dolo');
  assert.ok(doloResults.some((s) => s.label === 'Dolo 650'));
});

test('Classifies all CDSCO Annexure C and D drug classes accurately', () => {
  assert.equal(searchMedicine('Tramadol').cdscoClass, 'annexure_d_flush');
  assert.equal(searchMedicine('Methotrexate').cdscoClass, 'cytotoxic');
  assert.equal(searchMedicine('Cyclophosphamide').cdscoClass, 'cytotoxic');
  assert.equal(searchMedicine('Augmentin 625 Duo').cdscoClass, 'anti_infective');
  assert.equal(searchMedicine('Ciprofloxacin').cdscoClass, 'anti_infective');
  assert.equal(searchMedicine('Alprazolam').cdscoClass, 'controlled_non_flush');
  assert.equal(searchMedicine('Asthalin Inhaler').cdscoClass, 'aerosol_inhaler');
  assert.equal(searchMedicine('Human Insulin').cdscoClass, 'injectable_ampoule');
  assert.equal(searchMedicine('Benadryl').cdscoClass, 'liquids_syrups');
  assert.equal(searchMedicine('Betadine').cdscoClass, 'antiseptic_topical');
  assert.equal(searchMedicine('Dolo 650').cdscoClass, 'solids_semisolids');
  assert.equal(searchMedicine('MysteryCure X99').cdscoClass, 'unconfirmed');
});

test('Infers highest-risk Annexure C class for custom parsed combinations', () => {
  const cytoCombo = searchMedicine('Methotrexate + Paracetamol');
  assert.equal(cytoCombo.category, 'not_annexure_d');
  assert.equal(cytoCombo.cdscoClass, 'cytotoxic');

  const abxCombo = searchMedicine('Ciprofloxacin + Ibuprofen');
  assert.equal(abxCombo.category, 'not_annexure_d');
  assert.equal(abxCombo.cdscoClass, 'anti_infective');
});

test('Covers comprehensive modern pharmacology drug classes without duplicate IDs', async () => {
  const { MEDICINE_DATABASE } = await import('../data/medicines');
  const ids = new Set(MEDICINE_DATABASE.map((m) => m.id));
  assert.equal(ids.size, MEDICINE_DATABASE.length, 'Every medicine record must have a unique ID');
  assert.ok(MEDICINE_DATABASE.length >= 140, `Expected >= 140 records, got ${MEDICINE_DATABASE.length}`);

  // Verify broad medical-textbook pharmacological system lookups
  assert.equal(searchMedicine('Amlodipine').cdscoClass, 'solids_semisolids');
  assert.equal(searchMedicine('Eliquis').cdscoClass, 'solids_semisolids');
  assert.equal(searchMedicine('Forxiga').cdscoClass, 'solids_semisolids');
  assert.equal(searchMedicine('Escitalopram').cdscoClass, 'solids_semisolids');
  assert.equal(searchMedicine('Gardenal').cdscoClass, 'controlled_non_flush');
  assert.equal(searchMedicine('Meropenem').cdscoClass, 'anti_infective');
  assert.equal(searchMedicine('Rifampicin').cdscoClass, 'anti_infective');
  assert.equal(searchMedicine('Paclitaxel').cdscoClass, 'cytotoxic');
  assert.equal(searchMedicine('Foracort').cdscoClass, 'aerosol_inhaler');
  assert.equal(searchMedicine('Clexane').cdscoClass, 'injectable_ampoule');
  assert.equal(searchMedicine('Duphalac').cdscoClass, 'liquids_syrups');
  assert.equal(searchMedicine('Savlon').cdscoClass, 'antiseptic_topical');
});

test('Handles dosage prefixes, strengths, and doubtful typo/partial queries safely', () => {
  const tabDolo = searchMedicine('Tab. Dolo 650');
  assert.equal(tabDolo.category, 'not_annexure_d');
  assert.equal(tabDolo.medicineName, 'Dolo 650 (Paracetamol)');

  const metforminDose = searchMedicine('Metformin 500mg');
  assert.equal(metforminDose.category, 'not_annexure_d');
  assert.equal(metforminDose.genericName, 'Metformin Hydrochloride');

  const diazepamDose = searchMedicine('Diazepam 5mg');
  assert.equal(diazepamDose.category, 'annexure_d');
  assert.deepEqual(diazepamDose.matchedAnnexureDIngredients, ['Diazepam']);

  const typoMatch = searchMedicine('Tramadole');
  assert.equal(typoMatch.category, 'requires_verification');
  assert.equal(typoMatch.matchType, 'ambiguous_brand');
  assert.ok(typoMatch.suggestedMatches?.includes('Tramadol'));

  const saridonSuggestions = getAutocompleteSuggestions('saridon');
  assert.ok(saridonSuggestions.some((s) => s.label === 'Saridon' && s.isDoubtful === true));
});

