export type Language = 'en' | 'te' | 'hi';

export type DisposalCategory = 'annexure_d' | 'not_annexure_d' | 'requires_verification';

export type CdscoDisposalClass =
  | 'annexure_d_flush'
  | 'anti_infective'
  | 'cytotoxic'
  | 'controlled_non_flush'
  | 'aerosol_inhaler'
  | 'injectable_ampoule'
  | 'liquids_syrups'
  | 'antiseptic_topical'
  | 'solids_semisolids'
  | 'unconfirmed';

export interface ActiveIngredientEntry {
  name: string;
  salt?: string;
  strength?: string;
  synonyms?: string[];
}

export interface AnnexureDIngredient {
  id: string;
  canonicalName: string;
  aliases: string[];
  commonForms: string[];
  patientNote: Record<Language, string>;
}

export interface MedicineRecord {
  id: string;
  brandNames: string[];
  genericName: string;
  activeIngredients: ActiveIngredientEntry[];
  dosageForm: string;
  dosageFormKey:
    | 'tablet'
    | 'capsule'
    | 'syrup'
    | 'injection'
    | 'patch'
    | 'cream'
    | 'inhaler'
    | 'solution'
    | 'multiple';
  cdscoClass: CdscoDisposalClass;
  verificationStatus: 'verified' | 'requires_verification';
  source: string;
  lastVerified: string;
  ambiguousNote?: Record<Language, string>;
}

export interface SearchResult {
  query: string;
  category: DisposalCategory;
  cdscoClass: CdscoDisposalClass;
  medicineName: string;
  genericName: string;
  activeIngredients: ActiveIngredientEntry[];
  matchedAnnexureDIngredients: string[];
  dosageForm: string;
  dosageFormKey: MedicineRecord['dosageFormKey'] | 'unknown';
  isCombination: boolean;
  knownBrands?: string[];
  suggestedMatches?: string[];
  source: string;
  lastVerified: string;
  verificationNote?: Record<Language, string>;
  matchType:
    | 'exact_brand'
    | 'exact_generic'
    | 'exact_ingredient'
    | 'combination_parsed'
    | 'ambiguous_brand'
    | 'not_found';
}

export interface AutocompleteSuggestion {
  id: string;
  label: string;
  sublabel: string;
  queryValue: string;
  isAnnexureD: boolean;
  isDoubtful?: boolean;
  isCombination: boolean;
}
