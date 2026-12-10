import { Language } from '../types/medicine';

export interface TranslationBundle {
  brandName: string;
  brandSubline: string;
  nav: {
    search: string;
    safety: string;
    annexureD: string;
    annexures: string;
    collectionLocator: string;
    guidance: string;
    ctaGuidance: string;
  };
  hero: {
    heading: string;
    subheading: string;
    inputLabel: string;
    inputPlaceholder: string;
    clearSearch: string;
    searchButton: string;
    quickExamplesLabel: string;
    autocompleteHeader: string;
    annexureTag: string;
    notFlushTag: string;
    verifyTag: string;
    comboTag: string;
    photoButton: string;
    photoInputLabel: string;
    photoReading: string;
    photoDetectedPrefix: string;
    photoClear: string;
    photoNotMedicineError: string;
    photoUnreadableError: string;
    photoUnsupportedError: string;
    photoServerError: string;
  };
  result: {
    medicineNameLabel: string;
    activeIngredientsLabel: string;
    dosageFormLabel: string;
    cdscoStatusLabel: string;
    disposalInstructionsTitle: string;
    precautionsTitle: string;
    sourceLabel: string;
    lastVerifiedLabel: string;
    verificationStatusLabel: string;
    verifiedStatusText: string;
    unverifiedStatusText: string;
    whyRecommendedTitle: string;
    combinationMatchPrefix: string;
    notSpecified: string;
    searchAnother: string;
    findCollectionCentreButton: string;
    photoMatchedNotice: string;
    tooltips: {
      activeIngredient: { term: string; explanation: string; triggerLabel: string };
      dosageForm: { term: string; explanation: string; triggerLabel: string };
      annexureD: { term: string; explanation: string; triggerLabel: string };
      verificationStatus: { term: string; explanation: string; triggerLabel: string };
    };
    annexureD: {
      badge: string;
      instructions: string[];
      precautions: string[];
      whyRecommended: string;
    };
    notAnnexureD: {
      badge: string;
      instructions: string[];
      precautions: string[];
      whyRecommended: string;
    };
    requiresVerification: {
      badge: string;
      headline: string;
      instructions: string[];
      precautions: string[];
      whyRecommended: string;
    };
    doubtfulDidYouMean: string;
    notFoundInCdsco: {
      badge: string;
      headline: string;
      instructions: string[];
      precautions: string[];
      whyRecommended: string;
    };
    annexureMethodSection: {
      heading: string;
      categoryLabel: string;
      patientRuleLabel: string;
      facilityMethodLabel: string;
      facilityNote: string;
      whyMattersLabel: string;
    };
  };
  dosageForms: Record<string, string>;
  safetySection: {
    title: string;
    subtitle: string;
    householdTitle: string;
    householdPoints: string[];
    hospitalTitle: string;
    hospitalPoints: string[];
  };
  annexureSection: {
    title: string;
    subtitle: string;
    clickHint: string;
    filterPlaceholder: string;
    showingCount: string;
  };
  completeAnnexures: {
    title: string;
    subtitle: string;
    tabs: {
      allDrugs: string;
      annexureC: string;
      annexureD: string;
      annexuresAB: string;
    };
    allDrugsFilterPlaceholder: string;
    allCategoryLabel: string;
    showingDrugsCount: string;
    clickForCard: string;
    patientRouteLabel: string;
    facilityRouteLabel: string;
    exampleMedicinesLabel: string;
    coreMethodsTitle: string;
    coreMethods: Array<{ name: string; summary: string }>;
    annexureABAudienceLabel: string;
    annexureABKeyPointsLabel: string;
    showAllDrugs: string;
    showFewerDrugs: string;
  };
  collectionLocator: {
    title: string;
    subtitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    searchButton: string;
    presetsLabel: string;
    mapBadgeLabel: string;
    mapAreaLabel: string;
    mapNotice: string;
    resultsTitle: string;
    acceptedLabel: string;
    pharmacistTipLabel: string;
    pharmacistGuidanceTitle: string;
    pharmacistChecklist: string[];
    simulatedDisclaimer: string;
  };
  officialGuidance: {
    title: string;
    description: string;
    referenceLabel: string;
    referenceValue: string;
    openDocumentButton: string;
    summaryButton: string;
    hideSummaryButton: string;
    summaryPoints: string[];
  };
  footer: {
    initiative: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brandName: 'Aushadh Suraksha',
    brandSubline: 'Aushadh Suraksha Farz · WHIF Global Hackathon 2026',
    nav: {
      search: 'Search',
      safety: 'Home vs Hospital',
      annexureD: 'Annexure D List',
      annexures: 'All Annexures',
      collectionLocator: 'Collection Map',
      guidance: 'Official Guidance',
      ctaGuidance: 'Official Guidance',
    },
    hero: {
      heading: 'How Should I Dispose of My Medicine?',
      subheading: 'Enter the name of your medicine to find simple and safe disposal instructions.',
      inputLabel: 'Search medicine by brand name, generic name, active ingredient, or combination',
      inputPlaceholder: 'e.g., Tramadol, Ultracet, Dolo 650, or Diazepam',
      clearSearch: 'Clear search input',
      searchButton: 'Find Disposal Instructions',
      quickExamplesLabel: 'Try an example:',
      autocompleteHeader: 'Matching verified medicines',
      annexureTag: 'Annexure D',
      notFlushTag: 'Do Not Flush',
      verifyTag: 'Verify Strip',
      comboTag: 'Combination',
      photoButton: 'Search by Photo',
      photoInputLabel: 'Upload or take a photo of a medicine strip, bottle, or box',
      photoReading: 'Reading medicine label from your photo...',
      photoDetectedPrefix: 'Read from photo:',
      photoClear: 'Remove photo',
      photoNotMedicineError: 'This image does not appear to show a medicine strip, bottle, or box. Please upload a clear photo of the medicine label or type the name above.',
      photoUnreadableError: 'We could not clearly read a medicine name or ingredient from this photo. Please try a closer, well-lit photo or type the name printed on the strip.',
      photoUnsupportedError: 'Please choose a JPEG, PNG, or WebP photo.',
      photoServerError: 'Unable to read the photo right now. Please type the medicine name in the search bar.',
    },
    result: {
      medicineNameLabel: 'Medicine Name',
      activeIngredientsLabel: 'Active Ingredient(s)',
      dosageFormLabel: 'Dosage Form',
      cdscoStatusLabel: 'CDSCO Annexure D Status',
      disposalInstructionsTitle: 'Safe Disposal Instructions',
      precautionsTitle: 'Important Precautions',
      sourceLabel: 'Source of Recommendation',
      lastVerifiedLabel: 'Last Verified',
      verificationStatusLabel: 'Verification Status',
      verifiedStatusText: 'Verified against CDSCO WI/01/DCC-P-25',
      unverifiedStatusText: 'Composition requires confirmation',
      whyRecommendedTitle: 'Why is this recommended?',
      combinationMatchPrefix: 'Matched CDSCO Annexure D ingredient(s):',
      notSpecified: 'Check printed medicine strip',
      searchAnother: 'Search another medicine',
      findCollectionCentreButton: 'Find Collection Centre',
      photoMatchedNotice: 'Identified from your uploaded medicine photo and checked against CDSCO records.',
      tooltips: {
        activeIngredient: {
          term: 'Active Ingredient',
          explanation: 'The actual medical chemical inside the medicine that treats your symptoms—usually printed below the brand name on the strip or bottle.',
          triggerLabel: 'Explain Active Ingredient',
        },
        dosageForm: {
          term: 'Dosage Form',
          explanation: 'The physical form of the medicine—such as a tablet, capsule, syrup, injection, cream, or skin patch—which affects how you dispose of it.',
          triggerLabel: 'Explain Dosage Form',
        },
        annexureD: {
          term: 'CDSCO Annexure D',
          explanation: 'An official list of 17 high-risk medicines from India’s drug regulator (CDSCO) that may be flushed if a take-back centre is unavailable, to prevent accidental harm to children or pets.',
          triggerLabel: 'Explain CDSCO Annexure D',
        },
        verificationStatus: {
          term: 'Verification Status',
          explanation: 'Shows whether this medicine’s exact ingredients were matched against the official May 2025 CDSCO guidance document without guessing.',
          triggerLabel: 'Explain Verification Status',
        },
      },
      annexureD: {
        badge: 'Included in CDSCO Annexure D – Flush List',
        instructions: [
          'First check if an authorised medicine take-back centre or pharmacy collection programme is immediately available.',
          'If no take-back option is immediately available, remove the medicine from its container and flush it down the toilet or sink right away.',
          'If disposing of a used or unused skin patch (such as Fentanyl or Buprenorphine), fold the sticky sides firmly together before flushing.',
          'Scratch out your name and personal details on the empty bottle or strip before discarding the empty packaging.',
        ],
        precautions: [
          'Do not throw this medicine in the household dustbin where children, pets, or others could find it.',
          'Even a single accidental dose or contact with a used patch can be life-threatening to a child or pet.',
          'Never share leftover prescription medicines with anyone else.',
        ],
        whyRecommended:
          'CDSCO Guidance Document WI/01/DCC-P-25 (dated 26 May 2025) places 17 high-risk medicines in Annexure D (the Flush List). Because accidental swallowing or skin exposure to these medicines can cause severe harm or fatal overdose in children, pets, or family members, flushing is advised when a take-back option is not readily available.',
      },
      notAnnexureD: {
        badge: 'This medicine is not listed in the current CDSCO Annexure D Flush List.',
        instructions: [
          'Do not flush it by default.',
          'Check whether an authorised medicine take-back facility or collection programme is available locally.',
          'Consult a pharmacist or local health authority for the appropriate disposal route.',
          'Keep the medicine securely away from children and pets until it can be disposed of safely.',
        ],
        precautions: [
          'Do not pour syrups, tablets, or capsules into sinks, toilets, or drains unless specifically instructed by a pharmacist or health authority.',
          'Do not assume a medicine is safe to throw directly into open household garbage without verifying local take-back or municipal rules.',
          'Store expired or unused medicines in a locked or high cabinet out of reach of children and pets.',
        ],
        whyRecommended:
          'Only the 17 specific active ingredients in CDSCO Annexure D are approved for flushing when take-back is unavailable. Flushing other medicines unnecessarily can enter rivers and groundwater. Checking with a local take-back facility, pharmacy, or local health authority ensures safe environmental and household disposal.',
      },
      requiresVerification: {
        badge: 'Further Verification Required',
        headline:
          'We could not confirm the composition of this medicine. Please check the ingredients printed on the medicine strip or consult a pharmacist.',
        instructions: [
          'Look at the medicine strip, bottle, or outer box to read the exact active ingredient(s) and salt name.',
          'Search again using the exact active ingredient name(s) printed on the pack (for example, "Tramadol + Paracetamol").',
          'Ask a licensed pharmacist or doctor before flushing or throwing away any medicine whose ingredients you cannot verify.',
        ],
        precautions: [
          'Do not flush an unverified medicine down the toilet or sink.',
          'Do not throw unverified medicines into household garbage where children or pets could reach them.',
          'Keep the medicine safely sealed and out of reach until a pharmacist confirms its disposal route.',
        ],
        whyRecommended:
          'Many medicine brands have multiple variants or similar names with very different active ingredients. Guessing a disposal method without confirming the exact active ingredient and salt can cause accidental poisoning or water contamination.',
      },
      doubtfulDidYouMean: 'Possible verified matches — select to check:',
      notFoundInCdsco: {
        badge: 'Not Listed Under Any CDSCO Annexure',
        headline:
          'This medicine does not appear under any CDSCO Annexure. Do not flush it or discard it without pharmacist confirmation.',
        instructions: [
          'Do not flush this medicine down the toilet or sink.',
          'Check the active ingredient(s) printed on the medicine strip and search again by the generic salt name.',
          'Consult a licensed pharmacist or local health authority for safe authorised collection and disposal.',
          'Keep the medicine locked or stored securely away from children and pets until confirmed.',
        ],
        precautions: [
          'Do not pour unverified syrups, tablets, or capsules into drains, sinks, or municipal dustbins.',
          'Never guess whether a medicine is safe to flush based only on its brand name.',
          'Keep packaging intact so a pharmacist can identify the chemical ingredients accurately.',
        ],
        whyRecommended:
          'This name did not match any verified medicine across CDSCO Annexures A, B, C, or D in our database. Only the 17 specific active ingredients in Annexure D are permitted for flushing when take-back is unavailable; all unlisted or unverified drugs must be treated as non-flushable until confirmed by a pharmacist.',
      },
      annexureMethodSection: {
        heading: 'CDSCO Drug Class & Authorised Disposal Method',
        categoryLabel: 'CDSCO Category',
        patientRuleLabel: 'Patient Home Rule',
        facilityMethodLabel: 'Authorised Take-Back / Facility Method',
        facilityNote:
          'Executed by authorised take-back centres, pharmacies, and Pollution Control Board facilities under CDSCO Annexures A, B & C (not for household DIY disposal).',
        whyMattersLabel: 'Why This Method Matters',
      },
    },
    dosageForms: {
      tablet: 'Tablet',
      capsule: 'Capsule',
      syrup: 'Syrup / Oral Liquid',
      injection: 'Injection',
      patch: 'Transdermal Patch / Film',
      cream: 'Cream / Ointment / Gel',
      inhaler: 'Inhaler',
      solution: 'Solution',
      multiple: 'Combination / Multiple Forms',
      unknown: 'Unconfirmed — check strip',
    },
    safetySection: {
      title: 'Safe Household Disposal vs. Hospital Waste',
      subtitle:
        'Patient medicine disposal at home follows different rules from hospital biomedical waste. Do not apply hospital biohazard procedures to household medicines.',
      householdTitle: 'For Patients & Households',
      householdPoints: [
        'Use this tool to check if the active ingredient is in CDSCO Annexure D (Flush List).',
        'For non-Annexure D medicines, do not flush by default; look for an authorised take-back site or ask your pharmacist.',
        'Keep all unused and expired medicines locked away from children and pets until disposed of.',
      ],
      hospitalTitle: 'For Hospitals & Clinics Only',
      hospitalPoints: [
        'Hospitals follow separate Biomedical Waste Management Rules using colour-coded biohazard bins and licensed incinerators.',
        'Patients at home should not try to follow clinical biomedical waste segregation or incineration rules.',
        'If you have unused hospital-issued syringes or sharp needles, ask your clinic or local health centre how to return them safely.',
      ],
    },
    annexureSection: {
      title: 'CDSCO Annexure D – 17 Verified Flush-List Ingredients',
      subtitle:
        'Official list from CDSCO Guidance Document WI/01/DCC-P-25 (26 May 2025). Click any ingredient to view its patient disposal card.',
      clickHint: 'View instructions',
      filterPlaceholder: 'Filter the 17 ingredients...',
      showingCount: 'Showing {count} of 17 official ingredients',
    },
    completeAnnexures: {
      title: 'Complete CDSCO Drug Disposal Directory (Annexures A, B, C & D)',
      subtitle:
        'Browse all verified medicines across every CDSCO drug category, authorised Annexure C disposal methods, the 17 Annexure D flush-list drugs, and Annexure A & B return/record rules.',
      tabs: {
        allDrugs: 'All Verified Drugs',
        annexureC: 'Annexure C: Methods by Class',
        annexureD: 'Annexure D: 17 Flush List',
        annexuresAB: 'Annexures A & B: Records',
      },
      allDrugsFilterPlaceholder: 'Filter by brand, generic, or ingredient...',
      allCategoryLabel: 'All Classes',
      showingDrugsCount: 'Showing {count} of {total} verified medicines',
      clickForCard: 'View Card',
      patientRouteLabel: 'Home Patient Rule',
      facilityRouteLabel: 'Authorised Facility Method',
      exampleMedicinesLabel: 'Verified examples (click to inspect):',
      coreMethodsTitle: 'Core CDSCO Annexure C Immobilisation & Destruction Methods',
      coreMethods: [
        {
          name: 'Waste Encapsulation',
          summary:
            'Sealing solid/semi-solid medicines (up to 75% fill) inside plastic or steel drums using cement, lime, or bituminous sand before placing in an engineered landfill.',
        },
        {
          name: 'Waste Inertization',
          summary:
            'Removing packaging, grinding solid pharmaceuticals into powder, and mixing with water, cement, and lime (approx. 65% drug waste : 15% lime : 15% cement : 5% water) so drugs cannot leach into groundwater.',
        },
        {
          name: 'High-Temperature Incineration (≥1200°C)',
          summary:
            'Two-chamber PCB-authorised incineration with flue-gas scrubbers, mandatory for cytotoxic/cancer drugs, anti-infectives, and bulk controlled substances.',
        },
        {
          name: 'Engineered Landfill (≤1% Un-Immobilized Cap)',
          summary:
            'Controlled sanitary landfilling with leachate collection; untreated solid pharmaceutical waste is strictly capped at ≤1% of total daily municipal waste.',
        },
      ],
      annexureABAudienceLabel: 'Applies to',
      annexureABKeyPointsLabel: 'Key CDSCO Requirements',
      showAllDrugs: 'Show All {count} Medicines',
      showFewerDrugs: 'Show Compact View',
    },
    collectionLocator: {
      title: 'Find an Authorised Medicine Collection Centre',
      subtitle:
        'Search your city or PIN code in this simulated map preview to see typical authorised take-back points, and consult your local pharmacist before disposing of unused or expired medicines per CDSCO guidance.',
      inputLabel: 'Enter city, locality, or 6-digit PIN code',
      inputPlaceholder: 'e.g., Hyderabad, 500032, Delhi, or Mumbai',
      searchButton: 'Search Simulated Map',
      presetsLabel: 'Sample cities:',
      mapBadgeLabel: 'Simulated Location Map Preview',
      mapAreaLabel: 'Simulated area',
      mapNotice:
        'Illustrative map placeholder — select a pin or search your area, then ask your local pharmacist to confirm the nearest active collection bin.',
      resultsTitle: 'Simulated Authorised Collection Points near {area}',
      acceptedLabel: 'Typically accepted',
      pharmacistTipLabel: 'Local Pharmacist Step',
      pharmacistGuidanceTitle: 'Consult Your Local Pharmacist (CDSCO Guidance)',
      pharmacistChecklist: [
        'Ask a licensed neighbourhood or hospital pharmacist whether they accept expired/unused medicines under CDSCO Annexure A & B return programmes.',
        'Keep strips, capsules, and syrups in their original labelled containers so the pharmacist can check active ingredients safely.',
        'Do not flush non-Annexure D medicines or discard them into municipal bins if a collection point is available.',
      ],
      simulatedDisclaimer:
        'Simulated preview only: map markers illustrate representative hospital, pharmacy, and primary health centre return points rather than live GPS coordinates.',
    },
    officialGuidance: {
      title: 'Official Government Guidance',
      description:
        'All disposal classifications in Aushadh Suraksha are aligned with the Central Drugs Standard Control Organisation (CDSCO) national guidance for household and public drug disposal.',
      referenceLabel: 'Official Reference',
      referenceValue: 'CDSCO Guidance Document WI/01/DCC-P-25, dated 26 May 2025',
      openDocumentButton: 'Access CDSCO Official Portal',
      summaryButton: 'Read Key Points Without Opening PDF',
      hideSummaryButton: 'Hide Key Summary',
      summaryPoints: [
        'Issued by CDSCO on 26 May 2025 (Document No. WI/01/DCC-P-25) for safe disposal of expired and unused drugs.',
        'Authorised drug take-back programmes or pharmacy collection points are the safest first choice whenever available locally.',
        'Annexure D lists 17 high-potency active ingredients where immediate flushing is permitted if take-back is not available, to prevent fatal accidental poisoning.',
        'Medicines not in Annexure D must not be flushed by default and require pharmacist or local health authority guidance.',
      ],
    },
    footer: {
      initiative: 'Aushadh Suraksha Farz · WHIF Global Hackathon 2026',
      disclaimer:
        'Patient safety information is verified against CDSCO Guidance Document WI/01/DCC-P-25 (26 May 2025). Always verify the active ingredient on your medicine strip or consult a qualified pharmacist if unsure.',
    },
  },

  te: {
    brandName: 'ఔషధ్ సురక్ష',
    brandSubline: 'ఔషధ్ సురక్ష ఫర్జ్ · WHIF గ్లోబల్ హ్యాకథాన్ 2026',
    nav: {
      search: 'వెతకండి',
      safety: 'ఇంటి vs ఆసుపత్రి నియమాలు',
      annexureD: 'అనుబంధం D జాబితా',
      annexures: 'అన్ని అనుబంధాలు',
      collectionLocator: 'సేకరణ మ్యాప్',
      guidance: 'ప్రభుత్వ మార్గదర్శకాలు',
      ctaGuidance: 'ప్రభుత్వ మార్గదర్శకాలు',
    },
    hero: {
      heading: 'నా మందును నేను ఎలా సురక్షితంగా పారవేయాలి?',
      subheading: 'సులభమైన మరియు సురక్షితమైన మందుల పారవేత సూచనలను తెలుసుకోవడానికి మీ మందు పేరును నమోదు చేయండి.',
      inputLabel: 'బ్రాండ్ పేరు, జెనరిక్ పేరు, క్రియాశీల పదార్థం లేదా కాంబినేషన్ మందు పేరు ద్వారా వెతకండి',
      inputPlaceholder: 'ఉదా: Tramadol, Ultracet, Dolo 650, లేదా Diazepam',
      clearSearch: 'వెతుకుటను క్లియర్ చేయండి',
      searchButton: 'పారవేసే సూచనలను చూడండి',
      quickExamplesLabel: 'ఉదాహరణ ప్రయత్నించండి:',
      autocompleteHeader: 'సరిపోలిన ధృవీకరించబడిన మందులు',
      annexureTag: 'అనుబంధం D',
      notFlushTag: 'ఫ్లష్ చేయవద్దు',
      verifyTag: 'స్ట్రిప్ చూడండి',
      comboTag: 'కాంబినేషన్',
      photoButton: 'ఫోటోతో వెతకండి',
      photoInputLabel: 'మందు స్ట్రిప్, సీసా లేదా పెట్టె ఫోటోను అప్‌లోడ్ చేయండి లేదా తీయండి',
      photoReading: 'మీ ఫోటో నుండి మందు లేబుల్‌ను చదువుతోంది...',
      photoDetectedPrefix: 'ఫోటో నుండి చదివిన వివరాలు:',
      photoClear: 'ఫోటోను తీసివేయండి',
      photoNotMedicineError: 'ఈ చిత్రంలో మందు స్ట్రిప్, సీసా లేదా పెట్టె స్పష్టంగా కనిపించడం లేదు. దయచేసి స్పష్టమైన ఫోటో అప్‌లోడ్ చేయండి లేదా పైన పేరు టైప్ చేయండి.',
      photoUnreadableError: 'ఈ ఫోటో నుండి మందు పేరు లేదా పదార్థాలను స్పష్టంగా చదవలేకపోయాము. దయచేసి దగ్గరగా, మంచి వెలుతురులో ఫోటో తీయండి లేదా పేరును టైప్ చేయండి.',
      photoUnsupportedError: 'దయచేసి JPEG, PNG, లేదా WebP ఫోటోను ఎంచుకోండి.',
      photoServerError: 'ప్రస్తుతం ఫోటోను చదవలేకపోయాము. దయచేసి సెర్చ్ బార్‌లో మందు పేరును టైప్ చేయండి.',
    },
    result: {
      medicineNameLabel: 'మందు పేరు',
      activeIngredientsLabel: 'క్రియాశీల పదార్థం (లు)',
      dosageFormLabel: 'మందు రూపం',
      cdscoStatusLabel: 'CDSCO అనుబంధం D స్థితి',
      disposalInstructionsTitle: 'సురక్షిత పారవేత సూచనలు',
      precautionsTitle: 'ముఖ్యమైన జాగ్రత్తలు',
      sourceLabel: 'సూచన మూలం',
      lastVerifiedLabel: 'చివరిగా ధృవీకరించబడిన తేదీ',
      verificationStatusLabel: 'ధృవీకరణ స్థితి',
      verifiedStatusText: 'CDSCO WI/01/DCC-P-25 ప్రకారం ధృవీకరించబడింది',
      unverifiedStatusText: 'మందు వివరాలు నిర్ధారణ అవసరం',
      whyRecommendedTitle: 'ఇది ఎందుకు సిఫార్సు చేయబడింది?',
      combinationMatchPrefix: 'గుర్తించబడిన CDSCO అనుబంధం D పదార్థం(లు):',
      notSpecified: 'మందు స్ట్రిప్‌పై చూడండి',
      searchAnother: 'మరో మందును వెతకండి',
      findCollectionCentreButton: 'సమీప సేకరణ కేంద్రాన్ని చూడండి',
      photoMatchedNotice: 'మీరు అప్‌లోడ్ చేసిన ఫోటో నుండి గుర్తించి CDSCO జాబితాతో తనిఖీ చేయబడింది.',
      tooltips: {
        activeIngredient: {
          term: 'క్రియాశీల పదార్థం (Active Ingredient)',
          explanation: 'మందులో వ్యాధిని నయం చేసే అసలు రసాయన పదార్థం—ఇది సాధారణంగా స్ట్రిప్ లేదా సీసాపై బ్రాండ్ పేరు క్రింద ముద్రించి ఉంటుంది.',
          triggerLabel: 'క్రియాశీల పదార్థం వివరణ చూడండి',
        },
        dosageForm: {
          term: 'మందు రూపం (Dosage Form)',
          explanation: 'మందు ఉండే రూపం—ఉదాహరణకు మాత్ర, క్యాప్సూల్, సిరప్, ఇంజెక్షన్ లేదా స్కిన్ ప్యాచ్. పారవేసే విధానం దీనిపై ఆధారపడి ఉంటుంది.',
          triggerLabel: 'మందు రూపం వివరణ చూడండి',
        },
        annexureD: {
          term: 'CDSCO అనుబంధం D',
          explanation: 'పిల్లలు లేదా పెంపుడు జంతువులకు ప్రమాదం జరగకుండా టేక్-బ్యాక్ లేనప్పుడు ఫ్లష్ చేయడానికి అనుమతించబడిన 17 అధిక-ప్రమాదకర మందుల అధికారిక భారత ప్రభుత్వ జాబితా.',
          triggerLabel: 'CDSCO అనుబంధం D వివరణ చూడండి',
        },
        verificationStatus: {
          term: 'ధృవీకరణ స్థితి',
          explanation: 'ఊహించకుండా మే 2025 అధికారిక CDSCO మార్గదర్శక పత్రంతో ఈ మందు పదార్థాలు సరిపోలాయో లేదో ఇది చూపుతుంది.',
          triggerLabel: 'ధృవీకరణ స్థితి వివరణ చూడండి',
        },
      },
      annexureD: {
        badge: 'CDSCO అనుబంధం D – ఫ్లష్ జాబితాలో చేర్చబడింది',
        instructions: [
          'ముందుగా మీ ప్రాంతంలో అధికారిక మందుల టేక్-బ్యాక్ కేంద్రం లేదా ఫార్మసీ సేకరణ కార్యక్రమం అందుబాటులో ఉందో లేదో చూడండి.',
          'టేక్-బ్యాక్ సౌకర్యం వెంటనే అందుబాటులో లేకపోతే, మందును దాని కంటైనర్ నుండి తీసి వెంటనే టాయిలెట్ లేదా సింక్‌లో ఫ్లష్ చేయండి.',
          'వాడిన లేదా వాడని స్కిన్ ప్యాచ్ (ఉదాహరణకు ఫెంటానిల్ లేదా బుప్రెనార్ఫిన్) పారవేసేటప్పుడు, అంటుకునే వైపులను గట్టిగా మడిచి ఫ్లష్ చేయండి.',
          'ఖాళీ సీసా లేదా స్ట్రిప్ పారవేసే ముందు దానిపై ఉన్న మీ పేరు మరియు వ్యక్తిగత వివరాలను తుడిచివేయండి.',
        ],
        precautions: [
          'పిల్లలు, పెంపుడు జంతువులు లేదా ఇతరులకు దొరికేలా ఈ మందును ఇంటి చెత్తబుట్టలో వేయకండి.',
          'పొరపాటున ఒక్క మోతాదు తీసుకున్నా లేదా వాడిన ప్యాచ్‌ను తాకినా పిల్లలకు లేదా పెంపుడు జంతువులకు ప్రాణాపాయం కలగవచ్చు.',
          'మిగిలిన ప్రిస్క్రిప్షన్ మందులను ఇతరులతో ఎప్పుడూ పంచుకోకండి.',
        ],
        whyRecommended:
          'CDSCO మార్గదర్శక పత్రం WI/01/DCC-P-25 (26 మే 2025 నాటిది) అనుబంధం D (ఫ్లష్ జాబితా) లో 17 అధిక-ప్రమాదకర మందులను చేర్చింది. వీటిని పిల్లలు లేదా పెంపుడు జంతువులు పొరపాటున మింగితే ప్రాణాంతకం కావచ్చు కాబట్టి, టేక్-బ్యాక్ లేనప్పుడు వెంటనే ఫ్లష్ చేయడం సూచించబడింది.',
      },
      notAnnexureD: {
        badge: 'ఈ మందు ప్రస్తుత CDSCO అనుబంధం D ఫ్లష్ జాబితాలో లేదు.',
        instructions: [
          'దీనిని సాధారణంగా ఫ్లష్ చేయవద్దు.',
          'మీ ప్రాంతంలో అధికారిక మందుల టేక్-బ్యాక్ కేంద్రం లేదా సేకరణ కార్యక్రమం అందుబాటులో ఉందో లేదో తనిఖీ చేయండి.',
          'సరైన పారవేత విధానం కోసం ఫార్మసిస్ట్ లేదా స్థానిక ఆరోగ్య అధికారిని సంప్రదించండి.',
          'సురక్షితంగా పారవేసే వరకు ఈ మందును పిల్లలు మరియు పెంపుడు జంతువులకు దూరంగా భద్రంగా ఉంచండి.',
        ],
        precautions: [
          'ఫార్మసిస్ట్ లేదా ఆరోగ్య అధికారి ప్రత్యేకంగా చెప్పకపోతే సిరప్‌లు, టాబ్లెట్లు లేదా క్యాప్సూల్స్‌ను సింక్‌లు, టాయిలెట్లు లేదా డ్రెయిన్‌లలో పోయకండి.',
          'స్థానిక నియమాలను నిర్ధారించకుండా మందులను నేరుగా ఇంటి చెత్తలో వేయడం సురక్షితమని భావించకండి.',
          'గడువు ముగిసిన లేదా మిగిలిన మందులను పిల్లలకు అందని తాళం వేసిన క్యాబినెట్‌లో ఉంచండి.',
        ],
        whyRecommended:
          'టేక్-బ్యాక్ అందుబాటులో లేనప్పుడు కేవలం CDSCO అనుబంధం D లోని 17 ప్రత్యేక మందులను మాత్రమే ఫ్లష్ చేయడానికి అనుమతి ఉంది. ఇతర మందులను ఫ్లష్ చేస్తే నదులు మరియు భూగర్భ జలాలు కలుషితమవుతాయి. స్థానిక టేక్-బ్యాక్ కేంద్రం లేదా ఫార్మసిస్ట్ సలహా తీసుకోవడం పర్యావరణానికి మరియు కుటుంబానికి సురక్షితం.',
      },
      requiresVerification: {
        badge: 'తదుపరి నిర్ధారణ అవసరం',
        headline:
          'ఈ మందులోని పదార్థాలను మేము నిర్ధారించలేకపోయాము. దయచేసి మందు స్ట్రిప్‌పై ముద్రించిన పదార్థాలను తనిఖీ చేయండి లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి.',
        instructions: [
          'మందు స్ట్రిప్, సీసా లేదా పెట్టెపై ఉన్న ఖచ్చితమైన క్రియాశీల పదార్థం(లు) మరియు సాల్ట్ పేరును చదవండి.',
          'ప్యాక్‌పై ఉన్న ఖచ్చితమైన క్రియాశీల పదార్థం పేరుతో (ఉదా: "Tramadol + Paracetamol") మళ్ళీ వెతకండి.',
          'పదార్థాలు నిర్ధారణ కాని ఏ మందునైనా ఫ్లష్ చేసే ముందు లేదా పారవేసే ముందు ఫార్మసిస్ట్ లేదా డాక్టర్‌ను అడగండి.',
        ],
        precautions: [
          'నిర్ధారణ కాని మందును టాయిలెట్ లేదా సింక్‌లో ఫ్లష్ చేయవద్దు.',
          'పిల్లలు లేదా పెంపుడు జంతువులకు అందేలా నిర్ధారణ కాని మందులను ఇంటి చెత్తలో పడేయకండి.',
          'ఫార్మసిస్ట్ సరైన పారవేత మార్గాన్ని చెప్పే వరకు మందును సురక్షితంగా మూసి దూరంగా ఉంచండి.',
        ],
        whyRecommended:
          'చాలా మందుల బ్రాండ్లలో ఒకే పేరుతో వేర్వేరు పదార్థాలు ఉండే రకాలు ఉంటాయి. ఖచ్చితమైన పదార్థం తెలియకుండా పారవేత పద్ధతిని ఊహించడం వల్ల ప్రమాదవశాత్తూ విషప్రయోగం లేదా నీటి కాలుష్యం జరగవచ్చు.',
      },
      doubtfulDidYouMean: 'సరిపోలిన మందులు — తనిఖీ చేయడానికి ఎంచుకోండి:',
      notFoundInCdsco: {
        badge: 'ఏ CDSCO అనుబంధం జాబితాలోనూ లేదు',
        headline:
          'ఈ మందు ఏ CDSCO అనుబంధం క్రిందా కనిపించలేదు. ఫార్మసిస్ట్ నిర్ధారణ లేకుండా దీనిని ఫ్లష్ చేయవద్దు లేదా పారవేయవద్దు.',
        instructions: [
          'ఈ మందును టాయిలెట్ లేదా సింక్‌లో ఫ్లష్ చేయవద్దు.',
          'మందు స్ట్రిప్‌పై ముద్రించిన క్రియాశీల పదార్థం పేరును చూసి, ఆ జెనరిక్ సాల్ట్ పేరుతో మళ్ళీ వెతకండి.',
          'సురక్షిత సేకరణ మరియు పారవేత కోసం లైసెన్స్ ఉన్న ఫార్మసిస్ట్ లేదా స్థానిక ఆరోగ్య అధికారిని సంప్రదించండి.',
          'నిర్ధారణ అయ్యే వరకు ఈ మందును పిల్లలు మరియు పెంపుడు జంతువులకు దూరంగా భద్రంగా ఉంచండి.',
        ],
        precautions: [
          'నిర్ధారణ కాని సిరప్‌లు, టాబ్లెట్లు లేదా క్యాప్సూల్స్‌ను డ్రెయిన్లు, సింక్‌లు లేదా ఇంటి చెత్తలో వేయకండి.',
          'బ్రాండ్ పేరు ఆధారంగా మాత్రమే ఫ్లష్ చేయడం సురక్షితమని ఎప్పుడూ ఊహించకండి.',
          'ఫార్మసిస్ట్ రసాయన పదార్థాలను గుర్తించేలా మందు ప్యాకేజింగ్‌ను చెక్కుచెదరకుండా ఉంచండి.',
        ],
        whyRecommended:
          'మా డేటాబేస్‌లోని CDSCO అనుబంధాలు A, B, C లేదా D లలో దేనితోనూ ఈ పేరు సరిపోలలేదు. టేక్-బ్యాక్ లేనప్పుడు కేవలం అనుబంధం D లోని 17 మందులను మాత్రమే ఫ్లష్ చేయవచ్చు; జాబితాలో లేని మందులను ఫ్లష్ చేయరానివిగా పరిగణించాలి.',
      },
      annexureMethodSection: {
        heading: 'CDSCO మందుల వర్గం & అధికారిక పారవేత పద్ధతి',
        categoryLabel: 'CDSCO వర్గం',
        patientRuleLabel: 'రోగి ఇంటి నియమం',
        facilityMethodLabel: 'అధికారిక టేక్-బ్యాక్ / కేంద్రాల పారవేత పద్ధతి',
        facilityNote:
          'CDSCO అనుబంధాలు A, B & C ప్రకారం ఫార్మసీలు, టేక్-బ్యాక్ కేంద్రాలు మరియు PCB వ్యర్థాల కేంద్రాల ద్వారా మాత్రమే నిర్వహిస్తారు (ఇంటి వద్ద స్వయంగా చేయకూడదు).',
        whyMattersLabel: 'ఈ పద్ధతి ఎందుకు ముఖ్యం',
      },
    },
    dosageForms: {
      tablet: 'టాబ్లెట్ (మాత్ర)',
      capsule: 'క్యాప్సూల్',
      syrup: 'సిరప్ / ద్రవ మందు',
      injection: 'ఇంజెక్షన్',
      patch: 'స్కిన్ ప్యాచ్ / ఫిల్మ్',
      cream: 'క్రీమ్ / ఆయింట్‌మెంట్ / జెల్',
      inhaler: 'ఇన్‌హేలర్',
      solution: 'ద్రావణం',
      multiple: 'కాంబినేషన్ / వివిధ రూపాలు',
      unknown: 'నిర్ధారణ కాలేదు — స్ట్రిప్ చూడండి',
    },
    safetySection: {
      title: 'ఇంటి వద్ద సురక్షిత పారవేత vs ఆసుపత్రి వ్యర్థాలు',
      subtitle:
        'ఇంట్లో రోగులు మందులు పారవేసే విధానం ఆసుపత్రి బయోమెడికల్ వ్యర్థాల నియమాల నుండి భిన్నంగా ఉంటుంది. ఆసుపత్రి విధానాలను ఇంటి మందులకు వర్తింపజేయవద్దు.',
      householdTitle: 'రోగులు & గృహ వినియోగం కోసం (ఇంటి వద్ద)',
      householdPoints: [
        'మందులోని పదార్థం CDSCO అనుబంధం D (ఫ్లష్ జాబితా) లో ఉందో లేదో తెలుసుకోవడానికి ఈ సాధనాన్ని ఉపయోగించండి.',
        'అనుబంధం D లో లేని మందులను ఫ్లష్ చేయవద్దు; స్థానిక టేక్-బ్యాక్ కేంద్రం లేదా ఫార్మసిస్ట్ సహాయం తీసుకోండి.',
        'పారవేసే వరకు వాడని మరియు గడువు ముగిసిన మందులను పిల్లలు, పెంపుడు జంతువులకు దూరంగా ఉంచండి.',
      ],
      hospitalTitle: 'ఆసుపత్రులు & క్లినిక్‌ల కోసం మాత్రమే (ఇంటికి కాదు)',
      hospitalPoints: [
        'ఆసుపత్రులు రంగుల బయోహజార్డ్ డబ్బాలు మరియు ప్రత్యేక ఇన్సినరేటర్లతో కూడిన బయోమెడికల్ వ్యర్థాల నియమాలను పాటిస్తాయి.',
        'ఇంట్లో ఉండే రోగులు ఆసుపత్రి స్థాయి బయోమెడికల్ వ్యర్థాల విధానాలను పాటించాల్సిన అవసరం లేదు.',
        'మీ ఇంట్లో వాడిన సూదులు లేదా సిరంజిలు ఉంటే, వాటిని సురక్షితంగా ఎలా తిరిగి ఇవ్వాలో మీ క్లినిక్ లేదా ఆరోగ్య కేంద్రాన్ని అడగండి.',
      ],
    },
    annexureSection: {
      title: 'CDSCO అనుబంధం D – 17 ధృవీకరించబడిన ఫ్లష్ జాబితా పదార్థాలు',
      subtitle:
        'CDSCO మార్గదర్శక పత్రం WI/01/DCC-P-25 (26 మే 2025) నుండి అధికారిక జాబితా. సూచనలు చూడటానికి ఏదైనా పదార్థంపై క్లిక్ చేయండి.',
      clickHint: 'సూచనలు చూడండి',
      filterPlaceholder: '17 పదార్థాలలో వెతకండి...',
      showingCount: 'మొత్తం 17 అధికారిక పదార్థాలలో {count} చూపుతోంది',
    },
    completeAnnexures: {
      title: 'పూర్తి CDSCO మందుల పారవేత జాబితా (అనుబంధాలు A, B, C & D)',
      subtitle:
        'అన్ని CDSCO మందుల వర్గాలు, అనుబంధం C పారవేత పద్ధతులు, అనుబంధం D లోని 17 ఫ్లష్ మందులు మరియు అనుబంధం A & B రికార్డు నియమాలను ఇక్కడ చూడండి.',
      tabs: {
        allDrugs: 'అన్ని ధృవీకరించిన మందులు',
        annexureC: 'అనుబంధం C: వర్గాల వారీ పద్ధతులు',
        annexureD: 'అనుబంధం D: 17 ఫ్లష్ జాబితా',
        annexuresAB: 'అనుబంధాలు A & B: రికార్డులు',
      },
      allDrugsFilterPlaceholder: 'బ్రాండ్, జెనరిక్ లేదా పదార్థం పేరుతో వెతకండి...',
      allCategoryLabel: 'అన్ని వర్గాలు',
      showingDrugsCount: 'మొత్తం {total} మందులలో {count} చూపుతోంది',
      clickForCard: 'వివరాలు చూడండి',
      patientRouteLabel: 'ఇంటి వద్ద నియమం',
      facilityRouteLabel: 'అధికారిక పారవేత పద్ధతి',
      exampleMedicinesLabel: 'ధృవీకరించిన ఉదాహరణలు (చూడటానికి క్లిక్ చేయండి):',
      coreMethodsTitle: 'ప్రధాన CDSCO అనుబంధం C సాంకేతిక పారవేత పద్ధతులు',
      coreMethods: [
        {
          name: 'వేస్ట్ ఎన్క్యాప్సులేషన్ (Waste Encapsulation)',
          summary:
            'ఘన/సెమీ-ఘన మందులను ప్లాస్టిక్ లేదా స్టీల్ డ్రమ్ములలో (75% వరకు) నింపి, సిమెంట్, సున్నం లేదా బిటుమినస్ ఇసుకతో సీల్ చేసి ఇంజినీర్డ్ ల్యాండ్‌ఫిల్‌లో ఉంచడం.',
        },
        {
          name: 'వేస్ట్ ఇనర్టైజేషన్ (Waste Inertization)',
          summary:
            'ప్యాకేజింగ్ తొలగించి, మందులను పొడిగా చేసి నీరు, సిమెంట్ మరియు సున్నంతో (సుమారు 65% మందు వ్యర్థం : 15% సున్నం : 15% సిమెంట్ : 5% నీరు) కలిపి భూగర్భ జలాల్లోకి లీక్ కాకుండా గట్టిగా మార్చడం.',
        },
        {
          name: 'హై-టెంపరేచర్ ఇన్సినరేషన్ (≥1200°C)',
          summary:
            'క్యాన్సర్ (సైటోటాక్సిక్) మందులు, యాంటీబయాటిక్స్ మరియు నియంత్రిత మందుల కోసం గ్యాస్ స్క్రబ్బర్లు ఉన్న డ్యూయల్-ఛాంబర్ PCB భస్మీకరణ యంత్రాలలో కాల్చడం.',
        },
        {
          name: 'ఇంజినీర్డ్ ల్యాండ్‌ఫిల్ (≤1% పరిమితి)',
          summary:
            'లీచేట్ సేకరణ వ్యవస్థ ఉన్న సురక్షిత ల్యాండ్‌ఫిల్; చికిత్స చేయని ఘన మందుల వ్యర్థాలు రోజువారీ మున్సిపల్ వ్యర్థాలలో ≤1% మించకూడదు.',
        },
      ],
      annexureABAudienceLabel: 'వర్తించేవారు',
      annexureABKeyPointsLabel: 'ముఖ్యమైన CDSCO నియమాలు',
      showAllDrugs: 'మొత్తం {count} మందులూ చూడండి',
      showFewerDrugs: 'తక్కువ మందులు చూపండి',
    },
    collectionLocator: {
      title: 'అధికారిక మందుల సేకరణ కేంద్రాన్ని కనుగొనండి',
      subtitle:
        'మీ నగరం లేదా పిన్ కోడ్‌ను ఈ నమూనా మ్యాప్‌లో వెతికి సమీప టేక్-బ్యాక్ కేంద్రాల ఉదాహరణలను చూడండి. CDSCO మార్గదర్శకాల ప్రకారం మందులను పారవేసే ముందు మీ స్థానిక ఫార్మసిస్ట్‌ను సంప్రదించండి.',
      inputLabel: 'నగరం, ప్రాంతం లేదా 6-అంకెల పిన్ కోడ్ నమోదు చేయండి',
      inputPlaceholder: 'ఉదా: Hyderabad, 500032, Delhi, లేదా Mumbai',
      searchButton: 'నమూనా మ్యాప్ వెతకండి',
      presetsLabel: 'నమూనా నగరాలు:',
      mapBadgeLabel: 'నమూనా స్థాన మ్యాప్ ప్రివ్యూ',
      mapAreaLabel: 'వెతికిన ప్రాంతం',
      mapNotice:
        'ఉదాహరణ మ్యాప్ ప్లేస్‌హోల్డర్ — పిన్‌ను ఎంచుకోండి లేదా మీ స్థానిక ఫార్మసిస్ట్‌ను అడిగి సమీప యాక్టివ్ సేకరణ కేంద్రాన్ని నిర్ధారించండి.',
      resultsTitle: '{area} సమీపంలోని నమూనా సేకరణ కేంద్రాలు',
      acceptedLabel: 'సాధారణంగా స్వీకరించేవి',
      pharmacistTipLabel: 'స్థానిక ఫార్మసిస్ట్ సలహా',
      pharmacistGuidanceTitle: 'మీ స్థానిక ఫార్మసిస్ట్‌ను సంప్రదించండి (CDSCO)',
      pharmacistChecklist: [
        'CDSCO అనుబంధం A & B ప్రకారం గడువు ముగిసిన మందులను స్వీకరిస్తారో లేదో మీ స్థానిక లేదా ఆసుపత్రి ఫార్మసిస్ట్‌ను అడగండి.',
        'ఫార్మసిస్ట్ పదార్థాలను సురక్షితంగా తనిఖీ చేయడానికి మందులను అసలు లేబుల్ ఉన్న స్ట్రిప్ లేదా సీసాలోనే ఉంచండి.',
        'సేకరణ కేంద్రం అందుబాటులో ఉన్నప్పుడు అనుబంధం D లో లేని మందులను ఫ్లష్ చేయవద్దు లేదా చెత్తలో వేయవద్దు.',
      ],
      simulatedDisclaimer:
        'ఇది నమూనా ప్రివ్యూ మాత్రమే: ఈ మ్యాప్ నిజమైన GPS స్థానాల బదులు ఆసుపత్రి, ఫార్మసీ మరియు ఆరోగ్య కేంద్రాల ఉదాహరణలను చూపుతుంది.',
    },
    officialGuidance: {
      title: 'అధికారిక ప్రభుత్వ మార్గదర్శకాలు',
      description:
        'ఔషధ్ సురక్షలోని అన్ని పారవేత సూచనలు భారత ప్రభుత్వ సెంట్రల్ డ్రగ్స్ స్టాండర్డ్ కంట్రోల్ ఆర్గనైజేషన్ (CDSCO) విడుదల చేసిన జాతీయ మార్గదర్శకాలకు అనుగుణంగా ఉన్నాయి.',
      referenceLabel: 'అధికారిక పత్రం',
      referenceValue: 'CDSCO మార్గదర్శక పత్రం WI/01/DCC-P-25, తేదీ 26 మే 2025',
      openDocumentButton: 'CDSCO అధికారిక పోర్టల్ తెరవండి',
      summaryButton: 'PDF తెరవకుండానే ముఖ్య అంశాలు చదవండి',
      hideSummaryButton: 'సారాంశాన్ని దాచండి',
      summaryPoints: [
        'గడువు ముగిసిన మరియు వాడని మందుల సురక్షిత పారవేత కోసం 26 మే 2025న CDSCO (పత్రం నం. WI/01/DCC-P-25) జారీ చేసింది.',
        'స్థానికంగా అందుబాటులో ఉన్నప్పుడల్లా అధికారిక మందుల టేక్-బ్యాక్ కేంద్రాలు లేదా ఫార్మసీ సేకరణ పాయింట్లు అత్యంత సురక్షితమైన మొదటి ఎంపిక.',
        'అనుబంధం D లోని 17 శక్తివంతమైన మందులు పిల్లలకు లేదా పెంపుడు జంతువులకు ప్రాణాంతకం కావచ్చు కాబట్టి, టేక్-బ్యాక్ లేనప్పుడు వెంటనే ఫ్లష్ చేయడానికి అనుమతి ఉంది.',
        'అనుబంధం D లో లేని మందులను సాధారణంగా ఫ్లష్ చేయకూడదు; ఫార్మసిస్ట్ లేదా స్థానిక ఆరోగ్య అధికారి సలహా తీసుకోవాలి.',
      ],
    },
    footer: {
      initiative: 'ఔషధ్ సురక్ష ఫర్జ్ · WHIF గ్లోబల్ హ్యాకథాన్ 2026',
      disclaimer:
        'రోగుల భద్రతా సమాచారం CDSCO మార్గదర్శక పత్రం WI/01/DCC-P-25 (26 మే 2025) ఆధారంగా ధృవీకరించబడింది. సందేహం ఉన్నప్పుడు ఎల్లప్పుడూ మందు స్ట్రిప్‌పై పదార్థాలను చూడండి లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి.',
    },
  },

  hi: {
    brandName: 'औषध सुरक्षा',
    brandSubline: 'औषध सुरक्षा फ़र्ज़ · WHIF ग्लोबल हैकाथॉन 2026',
    nav: {
      search: 'खोजें',
      safety: 'घर बनाम अस्पताल',
      annexureD: 'अनुलग्नक D सूची',
      annexures: 'सभी अनुलग्नक',
      collectionLocator: 'संग्रह मानचित्र',
      guidance: 'सरकारी दिशानिर्देश',
      ctaGuidance: 'सरकारी दिशानिर्देश',
    },
    hero: {
      heading: 'मैं अपनी दवा का सुरक्षित निपटान कैसे करूं?',
      subheading: 'सरल और सुरक्षित निपटान निर्देश जानने के लिए अपनी दवा का नाम दर्ज करें।',
      inputLabel: 'ब्रांड नाम, जेनेरिक नाम, सक्रिय तत्व या कॉम्बिनेशन दवा के नाम से खोजें',
      inputPlaceholder: 'जैसे: Tramadol, Ultracet, Dolo 650, या Diazepam',
      clearSearch: 'खोज साफ़ करें',
      searchButton: 'निपटान निर्देश खोजें',
      quickExamplesLabel: 'उदाहरण आज़माएं:',
      autocompleteHeader: 'मिलती-जुलती सत्यापित दवाएं',
      annexureTag: 'अनुलग्नक D',
      notFlushTag: 'फ्लश न करें',
      verifyTag: 'पत्ता जांचें',
      comboTag: 'कॉम्बिनेशन',
      photoButton: 'फ़ोटो से खोजें',
      photoInputLabel: 'दवा के पत्ते, बोतल या डिब्बे की फ़ोटो अपलोड करें या खींचें',
      photoReading: 'आपकी फ़ोटो से दवा का लेबल पढ़ा जा रहा है...',
      photoDetectedPrefix: 'फ़ोटो से पढ़ा गया विवरण:',
      photoClear: 'फ़ोटो हटाएं',
      photoNotMedicineError: 'इस फ़ोटो में दवा का पत्ता, बोतल या डिब्बा स्पष्ट नहीं दिख रहा है। कृपया साफ़ फ़ोटो अपलोड करें या ऊपर नाम टाइप करें।',
      photoUnreadableError: 'हम इस फ़ोटो से दवा का नाम या तत्व साफ़ नहीं पढ़ सके। कृपया अच्छी रोशनी में पास से फ़ोटो लें या नाम टाइप करें।',
      photoUnsupportedError: 'कृपया JPEG, PNG, या WebP फ़ोटो चुनें।',
      photoServerError: 'अभी फ़ोटो नहीं पढ़ी जा सकी। कृपया खोज बॉक्स में दवा का नाम टाइप करें।',
    },
    result: {
      medicineNameLabel: 'दवा का नाम',
      activeIngredientsLabel: 'सक्रिय तत्व',
      dosageFormLabel: 'दवा का रूप',
      cdscoStatusLabel: 'CDSCO अनुलग्नक D स्थिति',
      disposalInstructionsTitle: 'सुरक्षित निपटान निर्देश',
      precautionsTitle: 'महत्वपूर्ण सावधानियां',
      sourceLabel: 'सिफारिश का स्रोत',
      lastVerifiedLabel: 'अंतिम सत्यापन',
      verificationStatusLabel: 'सत्यापन स्थिति',
      verifiedStatusText: 'CDSCO WI/01/DCC-P-25 से सत्यापित',
      unverifiedStatusText: 'दवा की संरचना की पुष्टि आवश्यक है',
      whyRecommendedTitle: 'यह सिफारिश क्यों की गई है?',
      combinationMatchPrefix: 'पाया गया CDSCO अनुलग्नक D तत्व:',
      notSpecified: 'दवा के पत्ते पर जांचें',
      searchAnother: 'कोई अन्य दवा खोजें',
      findCollectionCentreButton: 'संग्रह केंद्र खोजें',
      photoMatchedNotice: 'आपकी अपलोड की गई फ़ोटो से पहचाना गया और CDSCO रिकॉर्ड से जांचा गया।',
      tooltips: {
        activeIngredient: {
          term: 'सक्रिय तत्व (Active Ingredient)',
          explanation: 'दवा के भीतर मौजूद वह मुख्य रासायनिक पदार्थ जो बीमारी ठीक करता है—यह आमतौर पर पत्ते या बोतल पर ब्रांड नाम के नीचे लिखा होता है।',
          triggerLabel: 'सक्रिय तत्व का अर्थ समझें',
        },
        dosageForm: {
          term: 'दवा का रूप (Dosage Form)',
          explanation: 'दवा का आकार या प्रकार—जैसे टैबलेट, कैप्सूल, सिरप, इंजेक्शन, क्रीम या स्किन पैच। निपटान का तरीका इस पर निर्भर करता है।',
          triggerLabel: 'दवा के रूप का अर्थ समझें',
        },
        annexureD: {
          term: 'CDSCO अनुलग्नक D',
          explanation: 'भारत के औषधि नियामक (CDSCO) की 17 उच्च-जोखिम वाली दवाओं की आधिकारिक सूची, जिन्हें बच्चों या पालतू जानवरों को नुकसान से बचाने के लिए टेक-बैक न होने पर फ्लश किया जा सकता है।',
          triggerLabel: 'CDSCO अनुलग्नक D का अर्थ समझें',
        },
        verificationStatus: {
          term: 'सत्यापन स्थिति',
          explanation: 'यह दर्शाता है कि दवा के सटीक तत्वों की पुष्टि बिना अंदाज़ा लगाए मई 2025 के आधिकारिक CDSCO दस्तावेज़ से हुई है या नहीं।',
          triggerLabel: 'सत्यापन स्थिति का अर्थ समझें',
        },
      },
      annexureD: {
        badge: 'CDSCO अनुलग्नक D – फ्लश सूची में शामिल',
        instructions: [
          'सबसे पहले जांचें कि क्या आपके क्षेत्र में कोई अधिकृत दवा टेक-बैक केंद्र या फ़ार्मेसी संग्रह कार्यक्रम तुरंत उपलब्ध है।',
          'यदि टेक-बैक सुविधा तुरंत उपलब्ध नहीं है, तो दवा को उसके डिब्बे या पत्ते से निकालकर तुरंत शौचालय (टॉयलेट) या सिंक में फ्लश कर दें।',
          'यदि आप इस्तेमाल किए हुए या बिना इस्तेमाल किए हुए स्किन पैच (जैसे फेंटानिल या ब्यूप्रेनॉर्फिन) का निपटान कर रहे हैं, तो फ्लश करने से पहले चिपकने वाले हिस्सों को आपस में मजबूती से मोड़ दें।',
          'खाली बोतल या पत्ते को फेंकने से पहले उस पर लिखा अपना नाम और व्यक्तिगत जानकारी मिटा दें।',
        ],
        precautions: [
          'इस दवा को घर के कूड़ेदान में न फेंकें, जहाँ बच्चे, पालतू जानवर या अन्य लोग इसे पा सकें।',
          'गलती से ली गई एक भी खुराक या इस्तेमाल किए हुए पैच का संपर्क किसी बच्चे या पालतू जानवर के लिए जानलेवा हो सकता है।',
          'बची हुई प्रिस्क्रिप्शन दवाएं कभी भी किसी अन्य व्यक्ति के साथ साझा न करें।',
        ],
        whyRecommended:
          'CDSCO मार्गदर्शन दस्तावेज़ WI/01/DCC-P-25 (दिनांक 26 मई 2025) ने अनुलग्नक D (फ्लश सूची) में 17 उच्च-जोखिम वाली दवाओं को शामिल किया है। इन दवाओं को गलती से निगलने या छूने से बच्चों और पालतू जानवरों की जान को गंभीर खतरा हो सकता है, इसलिए टेक-बैक उपलब्ध न होने पर तुरंत फ्लश करने की सलाह दी जाती है।',
      },
      notAnnexureD: {
        badge: 'यह दवा वर्तमान CDSCO अनुलग्नक D फ्लश सूची में शामिल नहीं है।',
        instructions: [
          'इसे सामान्य रूप से फ्लश न करें।',
          'जांचें कि क्या स्थानीय स्तर पर कोई अधिकृत दवा टेक-बैक सुविधा या संग्रह कार्यक्रम उपलब्ध है।',
          'उचित निपटान मार्ग के लिए किसी फ़ार्मासिस्ट या स्थानीय स्वास्थ्य प्राधिकरण से परामर्श लें।',
          'सुरक्षित निपटान होने तक दवा को बच्चों और पालतू जानवरों की पहुँच से सुरक्षित दूर रखें।',
        ],
        precautions: [
          'जब तक फ़ार्मासिस्ट या स्वास्थ्य अधिकारी द्वारा विशेष रूप से न कहा जाए, तब तक सिरप, गोलियों या कैप्सूल को सिंक, शौचालय या नाली में न बहाएं।',
          'स्थानीय नियमों की पुष्टि किए बिना यह न मानें कि दवा को सीधे घर के कूड़े में फेंकना सुरक्षित है।',
          'एक्सपायर या बची हुई दवाओं को बच्चों और पालतू जानवरों की पहुँच से दूर एक बंद अलमारी में रखें।',
        ],
        whyRecommended:
          'टेक-बैक उपलब्ध न होने पर केवल CDSCO अनुलग्नक D में सूचीबद्ध 17 विशेष दवाओं को ही फ्लश करने की अनुमति है। अन्य दवाओं को बिना जरूरत फ्लश करने से नदियां और भूजल दूषित हो सकते हैं। स्थानीय टेक-बैक केंद्र या फ़ार्मासिस्ट से सलाह लेना घर और पर्यावरण दोनों के लिए सुरक्षित है।',
      },
      requiresVerification: {
        badge: 'अतिरिक्त सत्यापन आवश्यक',
        headline:
          'हम इस दवा की संरचना की पुष्टि नहीं कर सके। कृपया दवा के पत्ते पर छपे तत्वों की जांच करें या किसी फ़ार्मासिस्ट से परामर्श लें।',
        instructions: [
          'दवा के पत्ते, बोतल या डिब्बे पर लिखे सटीक सक्रिय तत्व और सॉल्ट का नाम पढ़ें।',
          'पैकेट पर लिखे सटीक सक्रिय तत्व के नाम (जैसे "Tramadol + Paracetamol") से दोबारा खोजें।',
          'जिस दवा के तत्वों की पुष्टि न हो सके, उसे फ्लश करने या फेंकने से पहले किसी लाइसेंस प्राप्त फ़ार्मासिस्ट या डॉक्टर से पूछें।',
        ],
        precautions: [
          'असत्यापित दवा को शौचालय या सिंक में फ्लश न करें।',
          'असत्यापित दवाओं को घर के कूड़ेदान में न डालें जहाँ बच्चे या पालतू जानवर उन तक पहुँच सकें।',
          'जब तक फ़ार्मासिस्ट सही निपटान तरीका न बताए, दवा को सुरक्षित रूप से बंद और दूर रखें।',
        ],
        whyRecommended:
          'कई दवा ब्रांडों के एक ही नाम के अंतर्गत अलग-अलग सक्रिय तत्वों वाले प्रकार आते हैं। सटीक सक्रिय तत्व और सॉल्ट की पुष्टि किए बिना निपटान का तरीका अंदाज़े से अपनाने से गंभीर नुकसान या जल प्रदूषण हो सकता है।',
      },
      doubtfulDidYouMean: 'संभावित सत्यापित दवाएं — जांचने के लिए चुनें:',
      notFoundInCdsco: {
        badge: 'किसी भी CDSCO अनुलग्नक में सूचीबद्ध नहीं',
        headline:
          'यह दवा किसी भी CDSCO अनुलग्नक में शामिल नहीं दिखती है। फ़ार्मासिस्ट की पुष्टि के बिना इसे फ्लश न करें या न फेंकें।',
        instructions: [
          'इस दवा को शौचालय या सिंक में फ्लश न करें।',
          'दवा के पत्ते पर लिखे सक्रिय तत्व का नाम पढ़ें और उस जेनेरिक सॉल्ट नाम से दोबारा खोजें।',
          'सुरक्षित संग्रह और निपटान के लिए किसी लाइसेंस प्राप्त फ़ार्मासिस्ट या स्थानीय स्वास्थ्य प्राधिकरण से परामर्श लें।',
          'पुष्टि होने तक दवा को बच्चों और पालतू जानवरों की पहुँच से सुरक्षित दूर रखें।',
        ],
        precautions: [
          'असत्यापित सिरप, गोलियों या कैप्सूल को नाली, सिंक या घर के कूड़ेदान में न डालें।',
          'केवल ब्रांड नाम देखकर यह अंदाज़ा न लगाएं कि दवा को फ्लश करना सुरक्षित है।',
          'मूल पैकेट सुरक्षित रखें ताकि फ़ार्मासिस्ट दवा के रासायनिक तत्वों की सही पहचान कर सकें।',
        ],
        whyRecommended:
          'यह नाम हमारे डेटाबेस में CDSCO अनुलग्नक A, B, C या D की किसी भी सत्यापित दवा से मेल नहीं खाता। टेक-बैक न होने पर केवल अनुलग्नक D की 17 दवाओं को ही फ्लश करने की अनुमति है; सूची से बाहर की सभी दवाओं को फ़ार्मासिस्ट की पुष्टि तक फ्लश न करने योग्य माना जाता है।',
      },
      annexureMethodSection: {
        heading: 'CDSCO दवा श्रेणी और अधिकृत निपटान विधि',
        categoryLabel: 'CDSCO श्रेणी',
        patientRuleLabel: 'रोगी के लिए घरेलू नियम',
        facilityMethodLabel: 'अधिकृत टेक-बैक / केंद्र निपटान विधि',
        facilityNote:
          'CDSCO अनुलग्नक A, B और C के तहत फ़ार्मेसी, टेक-बैक केंद्र और प्रदूषण नियंत्रण बोर्ड (PCB) सुविधाओं द्वारा किया जाता है (घर पर स्वयं न करें)।',
        whyMattersLabel: 'यह विधि क्यों महत्वपूर्ण है',
      },
    },
    dosageForms: {
      tablet: 'टैबलेट (गोली)',
      capsule: 'कैप्सूल',
      syrup: 'सिरप / तरल दवा',
      injection: 'इंजेक्शन',
      patch: 'स्किन पैच / फिल्म',
      cream: 'क्रीम / मलहम / जेल',
      inhaler: 'इन्हेलर',
      solution: 'घोल (सॉल्यूशन)',
      multiple: 'कॉम्बिनेशन / विभिन्न रूप',
      unknown: 'अपुष्ट — दवा का पत्ता जांचें',
    },
    safetySection: {
      title: 'घर पर सुरक्षित दवा निपटान बनाम अस्पताल का कचरा',
      subtitle:
        'घर पर रोगियों द्वारा दवाओं का निपटान अस्पताल के बायोमेडिकल कचरे के नियमों से अलग होता है। घर की दवाओं पर अस्पताल के नियम लागू न करें।',
      householdTitle: 'रोगियों और घरों के लिए (घरेलू उपयोग)',
      householdPoints: [
        'यह जांचने के लिए इस टूल का उपयोग करें कि सक्रिय तत्व CDSCO अनुलग्नक D (फ्लश सूची) में है या नहीं।',
        'जो दवाएं अनुलग्नक D में नहीं हैं, उन्हें फ्लश न करें; अधिकृत टेक-बैक केंद्र खोजें या फ़ार्मासिस्ट से पूछें।',
        'निपटान होने तक सभी बची और एक्सपायर दवाओं को बच्चों और पालतू जानवरों से दूर सुरक्षित रखें।',
      ],
      hospitalTitle: 'केवल अस्पतालों और क्लीनिकों के लिए (घर के लिए नहीं)',
      hospitalPoints: [
        'अस्पताल रंग-कोडित बायोहज़ार्ड डिब्बों और विशेष भस्मक (इन्सिनेरेटर) वाले बायोमेडिकल अपशिष्ट नियमों का पालन करते हैं।',
        'घर पर रहने वाले रोगियों को अस्पताल के बायोमेडिकल कचरा नियमों का पालन नहीं करना चाहिए।',
        'यदि आपके पास घर पर इस्तेमाल की गई सुई या सिरिंज हैं, तो उन्हें सुरक्षित लौटाने के लिए अपने क्लीनिक या स्वास्थ्य केंद्र से पूछें।',
      ],
    },
    annexureSection: {
      title: 'CDSCO अनुलग्नक D – 17 सत्यापित फ्लश-सूची तत्व',
      subtitle:
        'CDSCO मार्गदर्शन दस्तावेज़ WI/01/DCC-P-25 (26 मई 2025) की आधिकारिक सूची। निर्देश देखने के लिए किसी भी तत्व पर क्लिक करें।',
      clickHint: 'निर्देश देखें',
      filterPlaceholder: '17 तत्वों में खोजें...',
      showingCount: '17 आधिकारिक तत्वों में से {count} दिख रहे हैं',
    },
    completeAnnexures: {
      title: 'संपूर्ण CDSCO दवा निपटान निर्देशिका (अनुलग्नक A, B, C और D)',
      subtitle:
        'सभी CDSCO दवा श्रेणियों की सत्यापित दवाएं, अनुलग्नक C की अधिकृत निपटान विधियां, अनुलग्नक D की 17 फ्लश-सूची दवाएं और अनुलग्नक A व B के रिकॉर्ड नियम देखें।',
      tabs: {
        allDrugs: 'सभी सत्यापित दवाएं',
        annexureC: 'अनुलग्नक C: श्रेणी-वार विधियां',
        annexureD: 'अनुलग्नक D: 17 फ्लश सूची',
        annexuresAB: 'अनुलग्नक A व B: रिकॉर्ड नियम',
      },
      allDrugsFilterPlaceholder: 'ब्रांड, जेनेरिक या सक्रिय तत्व से खोजें...',
      allCategoryLabel: 'सभी श्रेणियां',
      showingDrugsCount: 'कुल {total} में से {count} सत्यापित दवाएं दिख रही हैं',
      clickForCard: 'निर्देश देखें',
      patientRouteLabel: 'घरेलू नियम',
      facilityRouteLabel: 'अधिकृत निपटान विधि',
      exampleMedicinesLabel: 'सत्यापित उदाहरण (देखने के लिए क्लिक करें):',
      coreMethodsTitle: 'प्रमुख CDSCO अनुलग्नक C तकनीकी निपटान विधियां',
      coreMethods: [
        {
          name: 'वेस्ट एनकैप्सुलेशन (Waste Encapsulation)',
          summary:
            'ठोस/अर्ध-ठोस दवाओं को प्लास्टिक या स्टील के ड्रम (75% तक) में रखकर सीमेंट, चूना या बिटुमेन रेत से सील कर इंजीनियर्ड लैंडफिल में दबाना।',
        },
        {
          name: 'वेस्ट इनर्टाइजेशन (Waste Inertization)',
          summary:
            'पैकेजिंग हटाकर दवाओं का चूरा बनाना और पानी, सीमेंट व चूने (लगभग 65% दवा कचरा : 15% चूना : 15% सीमेंट : 5% पानी) में मिलाकर ठोस ब्लॉक बनाना ताकि भूजल दूषित न हो।',
        },
        {
          name: 'उच्च-तापमान भस्मीकरण (≥1200°C)',
          summary:
            'कैंसर (साइटोटॉक्सिक) दवाओं, एंटीबायोटिक्स और नियंत्रित दवाओं के लिए गैस-स्क्रबर युक्त ड्यूल-चैंबर PCB भस्मक में नष्ट करना।',
        },
        {
          name: 'इंजीनियर्ड लैंडफिल (≤1% सीमा)',
          summary:
            'लीचेट संग्रह वाला सुरक्षित लैंडफिल; बिना उपचार वाले ठोस दवा कचरे को दैनिक नगर निगम कचरे के ≤1% तक सीमित रखा जाता है।',
        },
      ],
      annexureABAudienceLabel: 'किस पर लागू',
      annexureABKeyPointsLabel: 'प्रमुख CDSCO आवश्यकताएं',
      showAllDrugs: 'सभी {count} दवाएं दिखाएं',
      showFewerDrugs: 'संक्षिप्त सूची दिखाएं',
    },
    collectionLocator: {
      title: 'अधिकृत दवा संग्रह केंद्र खोजें',
      subtitle:
        'प्रतिनिधि टेक-बैक केंद्र देखने के लिए इस सिम्युलेटेड मानचित्र में अपना शहर या पिन कोड खोजें, और CDSCO दिशानिर्देशों के अनुसार दवा निपटान से पहले स्थानीय फ़ार्मासिस्ट से सलाह लें।',
      inputLabel: 'शहर, क्षेत्र या 6-अंकीय पिन कोड दर्ज करें',
      inputPlaceholder: 'जैसे: Hyderabad, 500032, Delhi, या Mumbai',
      searchButton: 'मानचित्र पर खोजें',
      presetsLabel: 'नमूना शहर:',
      mapBadgeLabel: 'सिम्युलेटेड स्थान मानचित्र पूर्वावलोकन',
      mapAreaLabel: 'खोजा गया क्षेत्र',
      mapNotice:
        'यह एक सांकेतिक मानचित्र प्लेसहोल्डर है — अपने नज़दीकी सक्रिय संग्रह केंद्र की पुष्टि के लिए स्थानीय फ़ार्मासिस्ट से पूछें।',
      resultsTitle: '{area} के पास सिम्युलेटेड अधिकृत संग्रह केंद्र',
      acceptedLabel: 'आमतौर पर स्वीकृत',
      pharmacistTipLabel: 'स्थानीय फ़ार्मासिस्ट कदम',
      pharmacistGuidanceTitle: 'अपने स्थानीय फ़ार्मासिस्ट से परामर्श लें (CDSCO)',
      pharmacistChecklist: [
        'अपने नज़दीकी या अस्पताल फ़ार्मासिस्ट से पूछें कि क्या वे CDSCO अनुलग्नक A व B के तहत एक्सपायर/अप्रयुक्त दवाएं स्वीकार करते हैं।',
        'दवाओं को मूल लेबल वाले पत्ते या बोतल में रखें ताकि फ़ार्मासिस्ट सक्रिय तत्वों की सही जांच कर सकें।',
        'यदि संग्रह केंद्र उपलब्ध है, तो गैर-अनुलग्नक D दवाओं को फ्लश न करें और न ही घर के कूड़े में डालें।',
      ],
      simulatedDisclaimer:
        'केवल सिम्युलेटेड पूर्वावलोकन: मानचित्र के पिन लाइव GPS के बजाय अस्पताल, फ़ार्मेसी और प्राथमिक स्वास्थ्य केंद्रों का उदाहरण दिखाते हैं।',
    },
    officialGuidance: {
      title: 'आधिकारिक सरकारी दिशानिर्देश',
      description:
        'औषध सुरक्षा में सभी निपटान वर्गीकरण भारत सरकार के केंद्रीय औषधि मानक नियंत्रण संगठन (CDSCO) के राष्ट्रीय दिशानिर्देशों के अनुरूप हैं।',
      referenceLabel: 'आधिकारिक संदर्भ',
      referenceValue: 'CDSCO मार्गदर्शन दस्तावेज़ WI/01/DCC-P-25, दिनांक 26 मई 2025',
      openDocumentButton: 'CDSCO आधिकारिक पोर्टल खोलें',
      summaryButton: 'PDF खोले बिना मुख्य बिंदु पढ़ें',
      hideSummaryButton: 'सारांश छिपाएं',
      summaryPoints: [
        'एक्सपायर और अप्रयुक्त दवाओं के सुरक्षित निपटान के लिए 26 मई 2025 को CDSCO (दस्तावेज़ सं. WI/01/DCC-P-25) द्वारा जारी।',
        'जहाँ भी स्थानीय स्तर पर उपलब्ध हो, अधिकृत दवा टेक-बैक कार्यक्रम या फ़ार्मेसी संग्रह केंद्र सबसे सुरक्षित पहला विकल्प हैं।',
        'अनुलग्नक D में 17 अत्यधिक प्रभावशाली सक्रिय तत्व शामिल हैं जिन्हें टेक-बैक उपलब्ध न होने पर आकस्मिक विषाक्तता रोकने के लिए तुरंत फ्लश करने की अनुमति है।',
        'अनुलग्नक D में शामिल न होने वाली दवाओं को सामान्य रूप से फ्लश नहीं करना चाहिए और इसके लिए फ़ार्मासिस्ट या स्थानीय स्वास्थ्य प्राधिकरण की सलाह लेनी चाहिए।',
      ],
    },
    footer: {
      initiative: 'औषध सुरक्षा फ़र्ज़ · WHIF ग्लोबल हैकाथॉन 2026',
      disclaimer:
        'रोगी सुरक्षा जानकारी CDSCO मार्गदर्शन दस्तावेज़ WI/01/DCC-P-25 (26 मई 2025) के अनुसार सत्यापित है। संदेह होने पर हमेशा दवा के पत्ते पर सक्रिय तत्व की जांच करें या योग्य फ़ार्मासिस्ट से सलाह लें।',
    },
  },
};
