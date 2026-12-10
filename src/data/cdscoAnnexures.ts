import { CdscoDisposalClass, Language } from '../types/medicine';

export interface AnnexureOverviewItem {
  code: 'Annexure A' | 'Annexure B' | 'Annexure C' | 'Annexure D';
  title: Record<Language, string>;
  audience: Record<Language, string>;
  summary: Record<Language, string>;
  keyRequirements: Record<Language, string[]>;
}

export interface AnnexureCMethodDetail {
  cdscoClass: CdscoDisposalClass;
  annexureBadge: Record<Language, string>;
  categoryTitle: Record<Language, string>;
  patientAction: Record<Language, string>;
  authorizedMethodTitle: Record<Language, string>;
  authorizedMethodSteps: Record<Language, string>;
  environmentalReason: Record<Language, string>;
  exampleDrugs: string[];
}

export const CDSCO_ANNEXURES_OVERVIEW: AnnexureOverviewItem[] = [
  {
    code: 'Annexure A',
    title: {
      en: 'Record-Keeping Register (Retailers & Wholesalers)',
      te: 'రికార్డుల నిర్వహణ ఫార్మాట్ (రిటైలర్లు & హోల్‌సేలర్లు)',
      hi: 'रिकॉर्ड रखने का प्रारूप (रिटेलर और होलसेलर)',
    },
    audience: {
      en: 'Retail Pharmacies, Stockists & Distributors',
      te: 'మెడికల్ షాపులు, స్టాకిస్టులు & పంపిణీదారులు',
      hi: 'खुदरा फ़ार्मेसी, स्टॉकिस्ट और वितरक',
    },
    summary: {
      en: 'Prescribes the mandatory register for logging expired, damaged, or returned drugs (name, batch number, expiry date, quantity, and return/disposal destination) for regulatory inspection.',
      te: 'గడువు ముగిసిన లేదా తిరిగి వచ్చిన మందుల వివరాలను (మందు పేరు, బ్యాచ్ నంబర్, గడువు తేదీ, పరిమాణం) తప్పనిసరిగా నమోదు చేసే రిజిస్టర్ ఫార్మాట్.',
      hi: 'एक्सपायर, क्षतिग्रस्त या लौटाई गई दवाओं का पूरा विवरण (दवा का नाम, बैच नंबर, समाप्ति तिथि, मात्रा और वापसी का विवरण) दर्ज करने का अनिवार्य रजिस्टर।',
    },
    keyRequirements: {
      en: [
        'Segregate expired stock separately from saleable medicines in clearly marked containers.',
        'Record drug name, batch number, quantity, date of expiry, and distributor/manufacturer return date.',
        'Maintain traceability for Drug Inspectors and Pollution Control Board verification.',
      ],
      te: [
        'గడువు ముగిసిన మందులను అమ్మకానికి ఉన్న మందుల నుండి వేరుగా ఉంచాలి.',
        'మందు పేరు, బ్యాచ్ నంబర్, పరిమాణం మరియు తయారీదారుకు తిరిగి పంపిన తేదీని నమోదు చేయాలి.',
        'డ్రగ్ ఇన్‌స్పెక్టర్ల తనిఖీ కోసం పూర్తి వివరాలను భద్రపరచాలి.',
      ],
      hi: [
        'एक्सपायर दवाओं को बिक्री योग्य दवाओं से अलग चिह्नित डिब्बों में रखें।',
        'दवा का नाम, बैच नंबर, मात्रा, समाप्ति तिथि और वापसी की तारीख दर्ज करें।',
        'ड्रग इंस्पेक्टर और प्रदूषण नियंत्रण बोर्ड की जांच के लिए रिकॉर्ड सुरक्षित रखें।',
      ],
    },
  },
  {
    code: 'Annexure B',
    title: {
      en: 'Manufacturer Returns & Destruction Manifest',
      te: 'తయారీదారుల రిటర్న్ & పారవేత రికార్డు',
      hi: 'निर्माता वापसी और निपटान रिकॉर्ड',
    },
    audience: {
      en: 'Drug Manufacturers, Importers & Institutional Facilities',
      te: 'మందుల తయారీదారులు & సంస్థలు',
      hi: 'दवा निर्माता, आयातक और संस्थान',
    },
    summary: {
      en: 'Tracks reverse logistics from wholesalers/retailers back to manufacturers and documents final destruction at Pollution Control Board (PCB)-approved facilities within 6 months of expiry.',
      te: 'సప్లై చైన్ నుండి తయారీదారులకు తిరిగి వచ్చిన మందులను గడువు ముగిసిన 6 నెలల్లోపు PCB ఆమోదించిన కేంద్రాల ద్వారా నాశనం చేయడాన్ని నమోదు చేస్తుంది.',
      hi: 'थोक और खुदरा विक्रेताओं से निर्माता तक वापस आई एक्सपायर दवाओं और समाप्ति के 6 महीने के भीतर PCB-अनुमोदित केंद्र पर उनके सुरक्षित निपटान को ट्रैक करता है।',
    },
    keyRequirements: {
      en: [
        'Manufacturers must accept returned expired stock from the supply chain.',
        'No expired stock should remain un-disposed in the supply chain beyond 6 months past expiry.',
        'Final disposal must occur through PCB-authorized facilities under Bio-Medical Waste Rules.',
      ],
      te: [
        'తయారీదారులు సప్లై చైన్ నుండి తిరిగి వచ్చిన గడువు ముగిసిన మందులను స్వీకరించాలి.',
        'గడువు ముగిసిన 6 నెలలకు మించి స్టాక్ నిల్వ ఉండకూడదు.',
        'తుది పారవేత PCB ఆమోదించిన బయోమెడికల్ వ్యర్థాల కేంద్రాల ద్వారానే జరగాలి.',
      ],
      hi: [
        'निर्माताओं को सप्लाई चेन से वापस आई एक्सपायर दवाएं स्वीकार करनी होंगी।',
        'समाप्ति तिथि के 6 महीने से अधिक समय तक एक्सपायर स्टॉक सप्लाई चेन में नहीं रहना चाहिए।',
        'अंतिम निपटान बायोमेडिकल अपशिष्ट नियमों के तहत PCB-अधिकृत केंद्रों में होना चाहिए।',
      ],
    },
  },
  {
    code: 'Annexure C',
    title: {
      en: 'Approved Disposal Methods by Drug Category & Dosage Form',
      te: 'మందుల వర్గం & రూపం ఆధారంగా ఆమోదించబడిన పారవేత పద్ధతులు',
      hi: 'दवा की श्रेणी और रूप के अनुसार स्वीकृत निपटान विधियां',
    },
    audience: {
      en: 'Authorised Take-Back Programmes, Pharmacies, Hospitals & Waste Operators',
      te: 'అధికారిక టేక్-బ్యాక్ కేంద్రాలు, ఫార్మసీలు & వ్యర్థాల నిర్వహణ సంస్థలు',
      hi: 'अधिकृत टेक-बैक केंद्र, फ़ार्मेसी, अस्पताल और अपशिष्ट उपचार संयंत्र',
    },
    summary: {
      en: 'Defines safe technical destruction methods—Waste Encapsulation, Waste Inertization, High-Temperature Incineration (≥1200°C), Engineered Landfill, and Controlled Dilution—categorized by drug risk.',
      te: 'మందుల ప్రమాద స్థాయిని బట్టి ఎన్క్యాప్సులేషన్, ఇనర్టైజేషన్, హై-టెంపరేచర్ ఇన్సినరేషన్ (≥1200°C), ఇంజినీర్డ్ ల్యాండ్‌ఫిల్ వంటి సురక్షిత పారవేత పద్ధతులను వివరిస్తుంది.',
      hi: 'दवा के जोखिम के अनुसार वेस्ट एनकैप्सुलेशन, इनर्टाइजेशन, उच्च-तापमान भस्मीकरण (≥1200°C), इंजीनियर्ड लैंडफिल और नियंत्रित निपटान विधियां तय करता है।',
    },
    keyRequirements: {
      en: [
        'Anti-infectives (antibiotics) require encapsulation/inertization + incineration to stop Antimicrobial Resistance (AMR).',
        'Cytotoxic/antineoplastic cancer drugs require ≥1200°C dual-chamber incineration or encapsulation; never sewer or open-dump.',
        'Aerosols/inhalers must never be incinerated or punctured (explosion risk); use encapsulation/engineered landfill.',
      ],
      te: [
        'యాంటీబయాటిక్స్ (యాంటీ-ఇన్ఫెక్టివ్స్) AMR ను నిరోధించడానికి ఎన్క్యాప్సులేషన్ మరియు ఇన్సినరేషన్ చేయాలి.',
        'క్యాన్సర్ (సైటోటాక్సిక్) మందులను ≥1200°C వద్ద కాల్చాలి లేదా ఎన్క్యాప్సులేట్ చేయాలి; ఎప్పుడూ డ్రెయిన్‌లో పోయకూడదు.',
        'ఇన్‌హేలర్లు/ఏరోసోల్ డబ్బాలను ఎప్పుడూ కాల్చకూడదు లేదా రంధ్రం చేయకూడదు (పేలుడు ప్రమాదం).',
      ],
      hi: [
        'एंटीबायोटिक्स (एंटी-इंफेक्टिव) को एंटीमाइक्रोबियल रेजिस्टेंस (AMR) रोकने के लिए एनकैप्सुलेशन व भस्मीकरण से नष्ट किया जाता है।',
        'कैंसर (साइटोटॉक्सिक) दवाओं को ≥1200°C पर भस्म किया जाता है; इन्हें कभी नाली या खुले कूड़े में नहीं डालते।',
        'इन्हेलर और एरोसोल कैन को कभी जलाना या छेद करना नहीं चाहिए (विस्फोट का खतरा)।',
      ],
    },
  },
  {
    code: 'Annexure D',
    title: {
      en: 'High-Risk Flush List (17 Active Ingredients)',
      te: 'అధిక-ప్రమాదకర ఫ్లష్ జాబితా (17 క్రియాశీల పదార్థాలు)',
      hi: 'उच्च-जोखिम फ्लश सूची (17 सक्रिय तत्व)',
    },
    audience: {
      en: 'Patients & Households (when no take-back facility is immediately available)',
      te: 'రోగులు & గృహ వినియోగం (టేక్-బ్యాక్ సౌకర్యం వెంటనే లేనప్పుడు)',
      hi: 'रोगी और घर (जब टेक-बैक केंद्र तुरंत उपलब्ध न हो)',
    },
    summary: {
      en: 'Lists 17 potent opioids, narcotics, and sedatives where a single accidental dose can be fatal to children or pets, permitting immediate toilet/sink flushing if take-back is unavailable.',
      te: 'పిల్లలు లేదా పెంపుడు జంతువులకు ఒక్క మోతాదు కూడా ప్రాణాంతకం కాగల 17 శక్తివంతమైన మందుల జాబితా. టేక్-బ్యాక్ లేనప్పుడు వెంటనే ఫ్లష్ చేయడానికి అనుమతి ఉంది.',
      hi: '17 शक्तिशाली दर्द निवारक और शामक दवाओं की सूची, जिनकी एक गलती से ली गई खुराक बच्चों या पालतू जानवरों के लिए जानलेवा हो सकती है।',
    },
    keyRequirements: {
      en: [
        'First check if an authorised take-back centre or pharmacy collection point is immediately available.',
        'If unavailable, remove from container and flush immediately; fold skin patches sticky-side-to-sticky-side.',
        'Only these 17 listed active ingredients are approved for flushing.',
      ],
      te: [
        'ముందుగా స్థానిక టేక్-బ్యాక్ కేంద్రం లేదా ఫార్మసీ సేకరణ ఉందో లేదో చూడండి.',
        'లేకపోతే వెంటనే ఫ్లష్ చేయండి; స్కిన్ ప్యాచ్‌ల అంటుకునే వైపులను కలిపి మడిచి ఫ్లష్ చేయండి.',
        'కేవలం ఈ 17 పదార్థాలను మాత్రమే ఫ్లష్ చేయడానికి అనుమతి ఉంది.',
      ],
      hi: [
        'पहले जांचें कि क्या अधिकृत टेक-बैक केंद्र या फ़ार्मेसी संग्रह सुविधा तुरंत उपलब्ध है।',
        'उपलब्ध न होने पर तुरंत फ्लश करें; स्किन पैच के चिपकने वाले हिस्से आपस में मोड़कर फ्लश करें।',
        'केवल इन 17 सूचीबद्ध सक्रिय तत्वों को ही फ्लश करने की अनुमति है।',
      ],
    },
  },
];

export const CDSCO_ANNEXURE_C_METHODS: Record<CdscoDisposalClass, AnnexureCMethodDetail> = {
  annexure_d_flush: {
    cdscoClass: 'annexure_d_flush',
    annexureBadge: {
      en: 'Annexure D (Flush List) · Annexure C (Controlled Substances)',
      te: 'అనుబంధం D (ఫ్లష్ జాబితా) · అనుబంధం C (నియంత్రిత మందులు)',
      hi: 'अनुलग्नक D (फ्लश सूची) · अनुलग्नक C (नियंत्रित दवाएं)',
    },
    categoryTitle: {
      en: 'High-Potency Opioids, Narcotics & Sedatives (Annexure D)',
      te: 'అధిక-శక్తివంతమైన నొప్పి నివారిణులు & నియంత్రిత మందులు (అనుబంధం D)',
      hi: 'अत्यधिक प्रभावशाली दर्द निवारक व नियंत्रित दवाएं (अनुलग्नक D)',
    },
    patientAction: {
      en: 'Return to an authorised take-back site if immediately available; otherwise remove from packaging and flush down toilet/sink right away.',
      te: 'టేక్-బ్యాక్ కేంద్రం వెంటనే అందుబాటులో ఉంటే తిరిగి ఇవ్వండి; లేకపోతే వెంటనే టాయిలెట్ లేదా సింక్‌లో ఫ్లష్ చేయండి.',
      hi: 'यदि टेक-बैक केंद्र तुरंत उपलब्ध हो तो वहाँ लौटाएं; अन्यथा पैकेट से निकालकर तुरंत शौचालय या सिंक में फ्लश करें।',
    },
    authorizedMethodTitle: {
      en: 'High-Temperature Incineration or Waste Encapsulation (Annexure C)',
      te: 'హై-టెంపరేచర్ ఇన్సినరేషన్ లేదా వేస్ట్ ఎన్క్యాప్సులేషన్ (అనుబంధం C)',
      hi: 'उच्च-तापमान भस्मीकरण या वेस्ट एनकैप्सुलेशन (अनुलग्नक C)',
    },
    authorizedMethodSteps: {
      en: 'For bulk pharmacy/hospital stock returned under Annexure A & B: store under strict NDPS lock, immobilize via Waste Encapsulation or destroy via PCB-authorized High-Temperature Incineration.',
      te: 'ఫార్మసీలు/ఆసుపత్రులలో మిగిలిన నిల్వలను అనుబంధం A & B ప్రకారం నమోదు చేసి, ఎన్క్యాప్సులేషన్ లేదా హై-టెంపరేచర్ ఇన్సినరేషన్ ద్వారా నాశనం చేస్తారు.',
      hi: 'फ़ार्मेसी/अस्पताल के स्टॉक को अनुलग्नक A व B में दर्ज कर सख्त ताले में रखा जाता है और वेस्ट एनकैप्सुलेशन या उच्च-तापमान भस्मीकरण द्वारा नष्ट किया जाता है।',
    },
    environmentalReason: {
      en: 'Prevents fatal accidental overdose, child poisoning, and illicit diversion.',
      te: 'పిల్లలకు ప్రాణాంతక విషప్రయోగం మరియు మందుల దుర్వినియోగాన్ని నివారిస్తుంది.',
      hi: 'बच्चों में जानलेवा ओवरडोज़ और नशीली दवाओं के दुरुपयोग को रोकता है।',
    },
    exampleDrugs: ['Tramadol', 'Fentanyl', 'Morphine Sulfate', 'Diazepam', 'Tapentadol', 'Ultracet'],
  },

  anti_infective: {
    cdscoClass: 'anti_infective',
    annexureBadge: {
      en: 'Annexure C (Anti-Infectives / AMR Control) · Annexure A/B Return',
      te: 'అనుబంధం C (యాంటీ-ఇన్ఫెక్టివ్స్ / AMR నియంత్రణ) · అనుబంధం A/B',
      hi: 'अनुलग्नक C (एंटी-इंफेक्टिव / AMR नियंत्रण) · अनुलग्नक A/B',
    },
    categoryTitle: {
      en: 'Anti-Infectives, Antibiotics & Antimicrobials',
      te: 'యాంటీ-ఇన్ఫెక్టివ్స్, యాంటీబయాటిక్స్ & యాంటీమైక్రోబయల్స్',
      hi: 'एंटी-इंफेक्टिव, एंटीबायोटिक्स और रोगाणुरोधी दवाएं',
    },
    patientAction: {
      en: 'Never flush antibiotics or pour them into drains. Return unused doses to an authorised pharmacy/take-back site or consult a pharmacist.',
      te: 'యాంటీబయాటిక్స్‌ను ఎప్పుడూ ఫ్లష్ చేయవద్దు లేదా డ్రెయిన్‌లో పోయవద్దు. అధికారిక టేక్-బ్యాక్ కేంద్రం లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి.',
      hi: 'एंटीबायोटिक्स को कभी फ्लश न करें और न ही नाली में बहाएं। अधिकृत टेक-बैक केंद्र या फ़ार्मासिस्ट से संपर्क करें।',
    },
    authorizedMethodTitle: {
      en: 'Waste Encapsulation / Inertization + Medium or High-Temp Incineration',
      te: 'వేస్ట్ ఎన్క్యాప్సులేషన్ / ఇనర్టైజేషన్ + ఇన్సినరేషన్',
      hi: 'वेस्ट एनकैप्सुलेशन / इनर्टाइजेशन + उच्च-तापमान भस्मीकरण',
    },
    authorizedMethodSteps: {
      en: 'Segregate strictly in yellow non-chlorinated bags. Solid anti-infectives undergo Waste Encapsulation or Inertization (cement-lime immobilization) followed by Medium/High-Temperature Incineration (e.g., authorized cement kilns). Liquid antibiotics require controlled dilution/degradation or incineration.',
      te: 'పసుపు రంగు నాన్-క్లోరినేటెడ్ సంచుల్లో వేరు చేయాలి. ఘన యాంటీబయాటిక్స్‌ను సిమెంట్-సున్నంతో ఇనర్టైజేషన్/ఎన్క్యాప్సులేషన్ చేసి అధిక ఉష్ణోగ్రత వద్ద కాల్చాలి.',
      hi: 'पीले गैर-क्लोरीनीकृत बैग में अलग संग्रह। ठोस एंटीबायोटिक्स को सीमेंट-चूने से इनर्टाइजेशन/एनकैप्सुलेशन कर मध्यम या उच्च तापमान पर भस्म किया जाता है।',
    },
    environmentalReason: {
      en: 'Dumping or flushing antibiotics spreads drug-resistant superbugs (Antimicrobial Resistance / AMR) in rivers and soil.',
      te: 'యాంటీబయాటిక్స్‌ను నీటిలో కలపడం వల్ల నదులు మరియు మట్టిలో యాంటీమైక్రోబయల్ రెసిస్టెన్స్ (AMR) పెరుగుతుంది.',
      hi: 'एंटीबायोटिक्स को पानी या मिट्टी में फेंकने से दवा-प्रतिरोधी बैक्टीरिया (AMR) तेजी से फैलते हैं।',
    },
    exampleDrugs: ['Augmentin 625 Duo', 'Azithral 500', 'Ciprofloxacin', 'Metronidazole', 'Cefixime', 'Doxycycline', 'Fluconazole'],
  },

  cytotoxic: {
    cdscoClass: 'cytotoxic',
    annexureBadge: {
      en: 'Annexure C (Cytotoxic / Antineoplastic Drugs) · High Hazard',
      te: 'అనుబంధం C (సైటోటాక్సిక్ / క్యాన్సర్ మందులు) · అత్యధిక ప్రమాదం',
      hi: 'अनुलग्नक C (साइटोटॉक्सिक / कैंसर दवाएं) · उच्च जोखिम',
    },
    categoryTitle: {
      en: 'Cytotoxic & Antineoplastic (Cancer) Medicines',
      te: 'సైటోటాక్సిక్ & యాంటీనియోప్లాస్టిక్ (క్యాన్సర్) మందులు',
      hi: 'साइटोटॉक्सिक और एंटीनियोप्लास्टिक (कैंसर) दवाएं',
    },
    patientAction: {
      en: 'Do NOT flush, crush, open capsules, or put in home trash. Keep sealed in original container away from children and return strictly to your oncology clinic, hospital pharmacy, or authorised take-back programme.',
      te: 'ఫ్లష్ చేయవద్దు, పగలగొట్టవద్దు, ఇంటి చెత్తలో వేయవద్దు. అసలు డబ్బాలోనే సీల్ చేసి మీ ఆసుపత్రి ఫార్మసీ లేదా క్యాన్సర్ క్లినిక్‌కు మాత్రమే తిరిగి ఇవ్వండి.',
      hi: 'इन्हें फ्लश न करें, तोड़ें नहीं और घर के कूड़े में न डालें। मूल डिब्बे में सील रखकर केवल अपने कैंसर क्लिनिक, अस्पताल फ़ार्मेसी या अधिकृत टेक-बैक केंद्र को लौटाएं।',
    },
    authorizedMethodTitle: {
      en: 'Return to Manufacturer / Dual-Chamber Incineration (≥1200°C) or Encapsulation',
      te: 'తయారీదారుకు వాపసు / ≥1200°C డ్యూయల్-ఛాంబర్ ఇన్సినరేషన్ లేదా ఎన్క్యాప్సులేషన్',
      hi: 'निर्माता को वापसी / ≥1200°C ड्यूल-चैंबर भस्मीकरण या एनकैप्सुलेशन',
    },
    authorizedMethodSteps: {
      en: 'Return to manufacturer/supplier or destroy in specialized dual-chamber high-temperature incinerators (≥1200°C secondary chamber with flue-gas scrubbers). Never discharge to sewers or standard landfills unless immobilized via Waste Encapsulation.',
      te: 'తయారీదారుకు తిరిగి పంపాలి లేదా ≥1200°C డ్యూయల్-ఛాంబర్ ఇన్సినరేటర్‌లో నాశనం చేయాలి. ఎన్క్యాప్సులేషన్ చేయకుండా ఎప్పుడూ ల్యాండ్‌ఫిల్ లేదా మురుగునీటిలో వేయకూడదు.',
      hi: 'निर्माता को लौटाएं या ≥1200°C वाले ड्यूल-चैंबर भस्मक में गैस-क्लीनिंग सिस्टम के साथ नष्ट करें। बिना वेस्ट एनकैप्सुलेशन के कभी लैंडफिल या सीवर में न डालें।',
    },
    environmentalReason: {
      en: 'Cytotoxic agents damage healthy cells and DNA, posing severe toxicity to sanitation workers and water ecosystems.',
      te: 'సైటోటాక్సిక్ మందులు ఆరోగ్యకరమైన కణాలు మరియు DNA ను దెబ్బతీస్తాయి, పారిశుద్ధ్య కార్మికులకు మరియు నీటికి తీవ్ర హాని చేస్తాయి.',
      hi: 'साइटोटॉक्सिक दवाएं स्वस्थ कोशिकाओं और DNA को नुकसान पहुँचाती हैं, जिससे सफाईकर्मियों और जल स्रोतों को गंभीर खतरा होता है।',
    },
    exampleDrugs: ['Methotrexate', 'Cyclophosphamide', 'Cisplatin', 'Imatinib', 'Tamoxifen'],
  },

  controlled_non_flush: {
    cdscoClass: 'controlled_non_flush',
    annexureBadge: {
      en: 'Annexure C (Controlled Psychotropics) · Not in Annexure D Flush List',
      te: 'అనుబంధం C (నియంత్రిత మానసిక మందులు) · అనుబంధం D లో లేవు',
      hi: 'अनुलग्नक C (नियंत्रित मनोपचार दवाएं) · अनुलग्नक D में नहीं',
    },
    categoryTitle: {
      en: 'Controlled Sedatives & Psychotropic Medicines (Outside Annexure D)',
      te: 'నియంత్రిత నిద్ర & ఆందోళన మందులు (అనుబంధం D వెలుపల)',
      hi: 'नियंत्रित शामक और मनोपचार दवाएं (अनुलग्नक D से बाहर)',
    },
    patientAction: {
      en: 'Not in the Annexure D Flush List—do not flush by default. Store securely locked away from children/others and return via authorised take-back or consult a pharmacist.',
      te: 'అనుబంధం D ఫ్లష్ జాబితాలో లేదు—ఫ్లష్ చేయవద్దు. పిల్లలకు అందకుండా తాళం వేసి ఉంచి, టేక్-బ్యాక్ కేంద్రం లేదా ఫార్మసిస్ట్ సహాయం తీసుకోండి.',
      hi: 'यह अनुलग्नक D फ्लश सूची में नहीं है—इसे फ्लश न करें। बच्चों से दूर ताले में सुरक्षित रखें और अधिकृत टेक-बैक केंद्र या फ़ार्मासिस्ट से सलाह लें।',
    },
    authorizedMethodTitle: {
      en: 'Locked Segregation, Annexure A/B Tracking & Incineration / Encapsulation',
      te: 'లాక్డ్ సెగ్రిగేషన్, అనుబంధం A/B రికార్డింగ్ & ఇన్సినరేషన్ / ఎన్క్యాప్సులేషన్',
      hi: 'लॉक्ड पृथक्करण, अनुलग्नक A/B लॉगिंग और भस्मीकरण / एनकैप्सुलेशन',
    },
    authorizedMethodSteps: {
      en: 'Must be strictly segregated from general waste, recorded under Annexure A/B registers, and destroyed under authorized supervision via High-Temperature Incineration or Waste Encapsulation to prevent misuse.',
      te: 'సాధారణ వ్యర్థాల నుండి వేరు చేసి, అనుబంధం A/B లో నమోదు చేసి, పర్యవేక్షణలో ఇన్సినరేషన్ లేదా ఎన్క్యాప్సులేషన్ ద్వారా నాశనం చేస్తారు.',
      hi: 'सामान्य कचरे से अलग रखकर अनुलग्नक A/B में दर्ज किया जाता है और दुरुपयोग रोकने हेतु निगरानी में भस्मीकरण या एनकैप्सुलेशन से नष्ट किया जाता है।',
    },
    environmentalReason: {
      en: 'Prevents unauthorized diversion/dependency while protecting aquatic life from persistent psychiatric drugs.',
      te: 'మందుల దుర్వినియోగాన్ని అరికడుతూ జలచరాలను రక్షిస్తుంది.',
      hi: 'दवाओं के दुरुपयोग को रोकने के साथ-साथ जलीय जीवन को भी बचाता है।',
    },
    exampleDrugs: ['Alprazolam', 'Clonazepam', 'Lorazepam', 'Zolpidem'],
  },

  aerosol_inhaler: {
    cdscoClass: 'aerosol_inhaler',
    annexureBadge: {
      en: 'Annexure C (Aerosols & Pressurized Inhalers)',
      te: 'అనుబంధం C (ఏరోసోల్స్ & ఇన్‌హేలర్లు)',
      hi: 'अनुलग्नक C (एरोसोल और प्रेशराइज्ड इन्हेलर)',
    },
    categoryTitle: {
      en: 'Pressurized Inhalers, Sprays & Aerosol Canisters',
      te: 'ప్రెషరైజ్డ్ ఇన్‌హేలర్లు, స్ప్రేలు & ఏరోసోల్ క్యానిస్టర్లు',
      hi: 'प्रेशराइज्ड इन्हेलर, स्प्रे और एरोसोल कैन',
    },
    patientAction: {
      en: 'Never flush, puncture, crush, or burn an inhaler canister. Return unused/empty inhalers to an authorised pharmacy take-back point or ask your pharmacist.',
      te: 'ఇన్‌హేలర్ డబ్బాను ఎప్పుడూ ఫ్లష్ చేయవద్దు, రంధ్రం చేయవద్దు లేదా కాల్చవద్దు. ఫార్మసీ టేక్-బ్యాక్ కేంద్రానికి తిరిగి ఇవ్వండి.',
      hi: 'इन्हेलर कैन को कभी फ्लश न करें, छेद न करें और न ही जलाएं। खाली या बचे हुए इन्हेलर को फ़ार्मेसी टेक-बैक केंद्र पर लौटाएं।',
    },
    authorizedMethodTitle: {
      en: 'Waste Encapsulation or Engineered Landfill (Never Incinerate)',
      te: 'వేస్ట్ ఎన్క్యాప్సులేషన్ లేదా ఇంజినీర్డ్ ల్యాండ్‌ఫిల్ (కాల్చకూడదు)',
      hi: 'वेस्ट एनकैप्सुलेशन या इंजीनियर्ड लैंडफिल (भस्म न करें)',
    },
    authorizedMethodSteps: {
      en: 'Pressurized containers must NOT be incinerated or crushed due to explosion hazards. Authorized facilities safely depressurize or immobilize via Waste Encapsulation before placement in an engineered landfill.',
      te: 'పేలుడు ప్రమాదం ఉన్నందున ప్రెషరైజ్డ్ కంటైనర్లను కాల్చకూడదు. సురక్షితంగా ఒత్తిడిని తగ్గించి వేస్ట్ ఎన్క్యాప్సులేషన్ ద్వారా ఇంజినీర్డ్ ల్యాండ్‌ఫిల్‌లో పారవేస్తారు.',
      hi: 'विस्फोट के खतरे के कारण प्रेशराइज्ड कंटेनरों को भस्म नहीं किया जाता। अधिकृत केंद्र इन्हें सुरक्षित रूप से एनकैप्सुलेशन करके इंजीनियर्ड लैंडफिल में रखते हैं।',
    },
    environmentalReason: {
      en: 'Prevents container explosions in waste plants and minimizes propellant gas release.',
      te: 'వ్యర్థాల కేంద్రాలలో పేలుళ్లను మరియు వాయు కాలుష్యాన్ని నివారిస్తుంది.',
      hi: 'अपशिष्ट संयंत्रों में विस्फोट और प्रणोदक गैस उत्सर्जन को रोकता है।',
    },
    exampleDrugs: ['Asthalin Inhaler', 'Budecort'],
  },

  injectable_ampoule: {
    cdscoClass: 'injectable_ampoule',
    annexureBadge: {
      en: 'Annexure C (Ampoules, Vials & Injectables)',
      te: 'అనుబంధం C (యాంప్యూల్స్, వయల్స్ & ఇంజెక్షన్లు)',
      hi: 'अनुलग्नक C (एम्प्यूल, शीशियां और इंजेक्शन)',
    },
    categoryTitle: {
      en: 'Injectables, Insulin Pens, Glass Ampoules & Vials',
      te: 'ఇంజెక్షన్లు, ఇన్సులిన్ పెన్నులు, గాజు యాంప్యూల్స్ & వయల్స్',
      hi: 'इंजेक्शन, इंसुलिन पेन, कांच के एम्प्यूल और शीशियां',
    },
    patientAction: {
      en: 'Do not flush or crush glass vials/ampoules at home, and never put loose needles in household garbage. Keep capped in a sturdy puncture-proof box and return to your clinic or pharmacist.',
      te: 'ఇంట్లో గాజు వయల్స్‌ను పగలగొట్టవద్దు, ఫ్లష్ చేయవద్దు. సూదులను గట్టి మూత ఉన్న డబ్బాలో ఉంచి మీ క్లినిక్ లేదా ఫార్మసీకి తిరిగి ఇవ్వండి.',
      hi: 'घर पर कांच की शीशियां न तोड़ें और न फ्लश करें। सुइयों को मजबूत ढक्कन वाले डिब्बे में रखकर अपने क्लिनिक या फ़ार्मेसी को लौटाएं।',
    },
    authorizedMethodTitle: {
      en: 'Controlled Containment, Chemical Treatment & Encapsulation / Incineration',
      te: 'నియంత్రిత పద్ధతిలో రసాయన శుద్ధి & ఎన్క్యాప్సులేషన్ / ఇన్సినరేషన్',
      hi: 'नियंत्रित रासायनिक उपचार और एनकैप्सुलेशन / भस्मीकरण',
    },
    authorizedMethodSteps: {
      en: 'Avoid uncontrolled crushing. Liquid contents are neutralized or incinerated according to chemical class (e.g., antibiotic vials go to encapsulation/incineration), and glass/sharps go to PCB-authorized biomedical/engineered landfill disposal.',
      te: 'వయల్స్‌ను నియంత్రిత కేంద్రంలో మాత్రమే శుద్ధి చేసి, ద్రవాలను రసాయన వర్గం ప్రకారం ఇన్సినరేషన్ లేదా ఎన్క్యాప్సులేషన్ చేస్తారు.',
      hi: 'दवा के रासायनिक वर्ग के अनुसार तरल का उपचार/भस्मीकरण किया जाता है और कांच व शार्प्स को PCB-अनुमोदित एनकैप्सुलेशन या लैंडफिल में भेजा जाता है।',
    },
    environmentalReason: {
      en: 'Protects family members and waste handlers from needlestick injuries, broken glass, and chemical splash.',
      te: 'కుటుంబ సభ్యులకు మరియు పారిశుద్ధ్య కార్మికులకు సూది గాయాలు మరియు గాజు కోతల నుండి రక్షణ కల్పిస్తుంది.',
      hi: 'परिवार और सफाईकर्मियों को सुई लगने और टूटे कांच की चोट से बचाता है।',
    },
    exampleDrugs: ['Human Insulin', 'Ceftriaxone Injection'],
  },

  liquids_syrups: {
    cdscoClass: 'liquids_syrups',
    annexureBadge: {
      en: 'Annexure C (Liquids, Syrups & IV Fluids)',
      te: 'అనుబంధం C (ద్రవ మందులు, సిరప్‌లు & IV ద్రవాలు)',
      hi: 'अनुलग्नक C (तरल दवाएं, सिरप और IV द्रव)',
    },
    categoryTitle: {
      en: 'Oral Syrups, Drops & Intravenous (IV) Fluids',
      te: 'ఓరల్ సిరప్‌లు, డ్రాప్స్ & ఇంట్రావీనస్ (IV) ద్రవాలు',
      hi: 'ओरल सिरप, ड्रॉप्स और इंट्रावीनस (IV) तरल',
    },
    patientAction: {
      en: 'Do not pour syrups down home sinks or drains by default. Keep bottles tightly capped away from children and check with a take-back centre or pharmacist.',
      te: 'సిరప్‌లను సాధారణంగా ఇంటి సింక్‌లు లేదా డ్రెయిన్‌లలో పోయవద్దు. మూత గట్టిగా బిగించి టేక్-బ్యాక్ కేంద్రం లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి.',
      hi: 'सिरप को सामान्य रूप से घर के सिंक या नाली में न बहाएं। बोतल को कसकर बंद रखें और टेक-ब్యాక్ केंद्र या फ़ार्मासिस्ट से पूछें।',
    },
    authorizedMethodTitle: {
      en: 'Controlled Dilution / Chemical Decomposition or High-Temp Incineration',
      te: 'నియంత్రిత డైల్యూషన్ / రసాయన విచ్ఛిన్నం లేదా ఇన్సినరేషన్',
      hi: 'नियंत्रित तनुकरण / रासायनिक अपघटन या उच्च-तापमान भस्मीकरण',
    },
    authorizedMethodSteps: {
      en: 'Small quantities of non-hazardous syrups/IV fluids (vitamins, saline, glucose) may be diluted with water and discharged slowly to functional treatment sewers by authorized facilities; large volumes or hazardous liquids undergo chemical decomposition or high-temperature incineration.',
      te: 'ప్రమాదకరం కాని తక్కువ పరిమాణంలోని సిరప్‌లను అధికారిక కేంద్రాలలో నీటితో కలిపి నియంత్రితంగా శుద్ధి చేస్తారు; పెద్ద మొత్తాలను ఇన్సినరేషన్ చేస్తారు.',
      hi: 'गैर-खतरनाक तरल की छोटी मात्रा को अधिकृत केंद्रों में पानी से पतला कर नियंत्रित सीवर ट्रीटमेंट में या बड़ी मात्रा को उच्च-तापमान भस्मीकरण से नष्ट किया जाता है।',
    },
    environmentalReason: {
      en: 'Prevents high chemical load or active drug runoff in local household plumbing and groundwater.',
      te: 'ఇంటి డ్రైనేజీ మరియు భూగర్భ జలాల్లో మందుల రసాయన కాలుష్యాన్ని నివారిస్తుంది.',
      hi: 'स्थानीय नालियों और भूजल में रसायनों के जमाव को रोकता है।',
    },
    exampleDrugs: ['Benadryl Cough Formula', 'Normal Saline / Dextrose IV'],
  },

  antiseptic_topical: {
    cdscoClass: 'antiseptic_topical',
    annexureBadge: {
      en: 'Annexure C (Antiseptics, Disinfectants & Topicals)',
      te: 'అనుబంధం C (యాంటీసెప్టిక్స్, క్రిమిసంహారకాలు & క్రీమ్‌లు)',
      hi: 'अनुलग्नक C (एंटीसेप्टिक, कीटाणुनाशक और क्रीम)',
    },
    categoryTitle: {
      en: 'Topical Creams, Gels, Ointments & Antiseptic Solutions',
      te: 'క్రీమ్‌లు, జెల్స్, ఆయింట్‌మెంట్లు & యాంటీసెప్టిక్ ద్రావణాలు',
      hi: 'टॉपिकल क्रीम, जेल, मलहम और एंटीसेप्टिक घोल',
    },
    patientAction: {
      en: 'Do not flush tubes, creams, or antiseptic solutions. Check local pharmacy take-back programmes or consult your pharmacist; keep tightly capped away from children and pets.',
      te: 'క్రీమ్ ట్యూబ్‌లు లేదా యాంటీసెప్టిక్ ద్రావణాలను ఫ్లష్ చేయవద్దు. ఫార్మసీ టేక్-బ్యాక్ లేదా ఫార్మసిస్ట్ సలహా తీసుకోండి.',
      hi: 'क्रीम, जेल या एंटीसेप्टिक घोल को फ्लश न करें। स्थानीय टेक-बैक केंद्र या फ़ार्मासिस्ट से सलाह लें और बच्चों से दूर रखें।',
    },
    authorizedMethodTitle: {
      en: 'Encapsulation / Inertization (Creams) or Controlled Neutralization (Disinfectants)',
      te: 'ఎన్క్యాప్సులేషన్ / ఇనర్టైజేషన్ (క్రీమ్‌లు) లేదా రసాయన తటస్థీకరణ',
      hi: 'एनकैप्सुलेशन / इनर्टाइजेशन (क्रीम) या नियंत्रित निष्क्रियकरण',
    },
    authorizedMethodSteps: {
      en: 'Semi-solid tubes/creams follow Solid & Semi-Solid Annexure C protocols (Waste Encapsulation/Inertization/Landfill). Liquid disinfectants must not enter septic tanks or natural water bodies undiluted; authorized facilities chemically neutralize or treat them safely.',
      te: 'క్రీమ్‌లు/జెల్స్‌ను సెమీ-సాలిడ్ నియమాల ప్రకారం ఎన్క్యాప్సులేషన్ లేదా ల్యాండ్‌ఫిల్‌లో పారవేస్తారు; యాంటీసెప్టిక్స్‌ను సెప్టిక్ ట్యాంకుల్లో పోయకుండా రసాయనంగా శుద్ధి చేస్తారు.',
      hi: 'क्रीम व जेल को सेमी-सॉलिड नियमों के तहत एनकैप्सुलेशन/इनर्टाइजेशन से निपटाया जाता है; कीटाणुनाशकों को बिना उपचार सेप्टिक टैंक या नदी में नहीं डालते।',
    },
    environmentalReason: {
      en: 'Concentrated disinfectants kill helpful bacteria in sewage treatment plants and soil.',
      te: 'గాఢమైన క్రిమిసంహారకాలు మురుగునీటి శుద్ధి వ్యవస్థలోని ఉపయోగకరమైన బ్యాక్టీరియాను నాశనం చేస్తాయి.',
      hi: 'तेज़ कीटाणुनाशक सीवेज ट्रीटमेंट प्लांट के उपयोगी बैक्टीरिया को नष्ट कर देते हैं।',
    },
    exampleDrugs: ['Volini Gel', 'Betadine'],
  },

  solids_semisolids: {
    cdscoClass: 'solids_semisolids',
    annexureBadge: {
      en: 'Annexure C (Solids & Semi-Solids) · Annexure A/B Return',
      te: 'అనుబంధం C (ఘన & సెమీ-ఘన మందులు) · అనుబంధం A/B',
      hi: 'अनुलग्नक C (ठोस व अर्ध-ठोस दवाएं) · अनुलग्नक A/B',
    },
    categoryTitle: {
      en: 'General Tablets, Capsules, Powders & Non-Hazardous Solids',
      te: 'సాధారణ టాబ్లెట్లు, క్యాప్సూల్స్, పౌడర్లు & ఘన మందులు',
      hi: 'सामान्य टैबलेट, कैप्सूल, पाउडर और ठोस दवाएं',
    },
    patientAction: {
      en: 'Do not flush by default. Check for an authorised medicine take-back facility or pharmacy drop-off, or consult a pharmacist/local health authority.',
      te: 'సాధారణంగా ఫ్లష్ చేయవద్దు. స్థానిక టేక్-బ్యాక్ కేంద్రం లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి.',
      hi: 'सामान्य रूप से फ्लश न करें। स्थानीय टेक-बैक केंद्र या फ़ार्मेसी से पूछें, या फ़ार्मासिस्ट से सलाह लें।',
    },
    authorizedMethodTitle: {
      en: 'Waste Encapsulation, Waste Inertization or Engineered Landfill',
      te: 'వేస్ట్ ఎన్క్యాప్సులేషన్, వేస్ట్ ఇనర్టైజేషన్ లేదా ఇంజినీర్డ్ ల్యాండ్‌ఫిల్',
      hi: 'वेस्ट एनकैप्सुलेशन, वेस्ट इनर्टाइजेशन या इंजीनियर्ड लैंडफिल',
    },
    authorizedMethodSteps: {
      en: 'Remove outer cartons while keeping inner blister strips intact, place in plastic/steel drums, and treat via Waste Encapsulation (75% solids sealed in cement/bitumen) or Waste Inertization (powdered & mixed with cement/lime/water) before engineered landfilling. Un-immobilized landfilling is strictly capped at ≤1% of daily municipal waste.',
      te: 'బయటి కార్టన్ తీసివేసి లోపలి స్ట్రిప్‌లను ఉంచి, డ్రమ్ములలో వేస్ట్ ఎన్క్యాప్సులేషన్ లేదా సిమెంట్-సున్నంతో ఇనర్టైజేషన్ చేసి ఇంజినీర్డ్ ల్యాండ్‌ఫిల్‌లో పారవేస్తారు.',
      hi: 'बाहरी डिब्बा हटाकर अंदर की पट्टी सहित ड्रम में रखा जाता है और वेस्ट एनकैप्सुलेशन या इनर्टाइजेशन (सीमेंट-चूना पेस्ट) के बाद इंजीनियर्ड लैंडफिल में निपटाया जाता है।',
    },
    environmentalReason: {
      en: 'Immobilization locks active chemicals into a solid block so medicines cannot leach into groundwater.',
      te: 'మందుల రసాయనాలు భూగర్భ జలాల్లోకి లీక్ కాకుండా గట్టి బ్లాక్‌గా బంధిస్తుంది.',
      hi: 'इनर्टाइजेशन दवाओं को ठोस ब्लॉक में बंद कर देता है ताकि वे भूजल में न रिसें।',
    },
    exampleDrugs: ['Dolo 650', 'Combiflam', 'Pan 40', 'Glycomet', 'Ecosprin 75', 'Telma 40'],
  },

  unconfirmed: {
    cdscoClass: 'unconfirmed',
    annexureBadge: {
      en: 'Verification Required · Do Not Guess Disposal Method',
      te: 'నిర్ధారణ అవసరం · పారవేత పద్ధతిని ఊహించవద్దు',
      hi: 'सत्यापन आवश्यक · निपटान विधि का अंदाज़ा न लगाएं',
    },
    categoryTitle: {
      en: 'Unverified Medicine Composition',
      te: 'నిర్ధారణ కాని మందు వివరాలు',
      hi: 'असत्यापित दवा संरचना',
    },
    patientAction: {
      en: 'Check the active ingredients printed on the strip or consult a pharmacist before disposing.',
      te: 'స్ట్రిప్‌పై ముద్రించిన పదార్థాలను చూడండి లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి.',
      hi: 'पत्ते पर छपे सक्रिय तत्वों को पढ़ें या फ़ार्मासिस्ट से सलाह लें।',
    },
    authorizedMethodTitle: {
      en: 'Depends on Active Ingredient Class under CDSCO Annexure C / D',
      te: 'CDSCO అనుబంధం C / D ప్రకారం క్రియాశీల పదార్థంపై ఆధారపడి ఉంటుంది',
      hi: 'CDSCO अनुलग्नक C / D के तहत सक्रिय तत्व की श्रेणी पर निर्भर',
    },
    authorizedMethodSteps: {
      en: 'Different drug classes (e.g., Annexure D opioids vs. anti-infectives vs. cytotoxics) require completely different disposal routes. Confirming the exact printed active ingredient ensures the correct CDSCO protocol is followed.',
      te: 'వివిధ మందుల వర్గాలకు (అనుబంధం D vs యాంటీబయాటిక్స్ vs క్యాన్సర్ మందులు) వేర్వేరు పద్ధతులు అవసరం కాబట్టి ముందుగా పదార్థాన్ని నిర్ధారించాలి.',
      hi: 'विभिन्न श्रेणियों (जैसे अनुलग्नक D बनाम एंटीबायोटिक बनाम कैंसर दवाएं) के लिए अलग-अलग नियम हैं, इसलिए पहले सटीक तत्व की पुष्टि आवश्यक है।',
    },
    environmentalReason: {
      en: 'Prevents accidentally flushing non-flushable drugs or trashing high-risk medicines.',
      te: 'తప్పుడు పద్ధతిలో పారవేయడం వల్ల కలిగే ప్రమాదాలను నివారిస్తుంది.',
      hi: 'गलत निपटान से होने वाले स्वास्थ्य और पर्यावरण जोखिम को रोकता है।',
    },
    exampleDrugs: ['Saridon', 'Sumo'],
  },
};
