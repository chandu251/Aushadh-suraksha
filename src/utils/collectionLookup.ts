import { Language } from '../types/medicine';

export type CollectionCenterType =
  | 'retail_pharmacy'
  | 'hospital_pharmacy'
  | 'municipal_phc';

export interface SimulatedCollectionCenter {
  id: string;
  pinNumber: number;
  type: CollectionCenterType;
  name: Record<Language, string>;
  address: Record<Language, string>;
  distanceKm: string;
  acceptedTypes: Record<Language, string>;
  pharmacistAdvice: Record<Language, string>;
  /** Normalized SVG map coordinates (viewBox 0 0 480 300) */
  mapX: number;
  mapY: number;
}

export interface SimulatedLookupResult {
  searchedArea: string;
  isPreset: boolean;
  centers: SimulatedCollectionCenter[];
}

export const PRESET_CITIES: Array<{
  id: string;
  label: Record<Language, string>;
  query: string;
  samplePin: string;
}> = [
  {
    id: 'hyderabad',
    label: { en: 'Hyderabad (500032)', te: 'హైదరాబాద్ (500032)', hi: 'हैदराबाद (500032)' },
    query: 'Hyderabad',
    samplePin: '500032',
  },
  {
    id: 'delhi',
    label: { en: 'New Delhi (110001)', te: 'న్యూఢిల్లీ (110001)', hi: 'नई दिल्ली (110001)' },
    query: 'New Delhi',
    samplePin: '110001',
  },
  {
    id: 'mumbai',
    label: { en: 'Mumbai (400001)', te: 'ముంబై (400001)', hi: 'मुंबई (400001)' },
    query: 'Mumbai',
    samplePin: '400001',
  },
  {
    id: 'bengaluru',
    label: { en: 'Bengaluru (560001)', te: 'బెంగళూరు (560001)', hi: 'बेंगलुरु (560001)' },
    query: 'Bengaluru',
    samplePin: '560001',
  },
  {
    id: 'chennai',
    label: { en: 'Chennai (600001)', te: 'చెన్నై (600001)', hi: 'चेन्नई (600001)' },
    query: 'Chennai',
    samplePin: '600001',
  },
];

export function simulateLocationLookup(rawLocation: string): SimulatedLookupResult {
  const cleaned = rawLocation.trim() || 'Hyderabad (500032)';
  const normalized = cleaned.toLowerCase();
  const isPreset = PRESET_CITIES.some(
    (c) =>
      normalized.includes(c.id) ||
      normalized.includes(c.samplePin) ||
      normalized.includes(c.query.toLowerCase())
  );

  // Deterministic coordinate offsets so different searches feel responsive on the simulated map
  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) % 97;
  }
  const dx = (hash % 17) - 8;
  const dy = ((hash * 3) % 15) - 7;

  const centers: SimulatedCollectionCenter[] = [
    {
      id: 'sim-hospital-desk',
      pinNumber: 1,
      type: 'hospital_pharmacy',
      name: {
        en: `${cleaned} District Hospital Outpatient Take-Back Desk (Sample)`,
        te: `${cleaned} ప్రభుత్వ/జిల్లా ఆసుపత్రి ఫార్మసీ టేక్-బ్యాక్ కౌంటర్ (నమూనా)`,
        hi: `${cleaned} जिला अस्पताल आउटपेशेंट टेक-बैक काउंटर (नमूना)`,
      },
      address: {
        en: `Main Hospital Road, ${cleaned} — Near Outpatient Pharmacy Block`,
        te: `ప్రధాన ఆసుపత్రి రోడ్డు, ${cleaned} — అవుట్‌పేషెంట్ ఫార్మసీ వద్ద`,
        hi: `मुख्य अस्पताल रोड, ${cleaned} — ओपीडी फ़ार्मेसी ब्लॉक के पास`,
      },
      distanceKm: '0.9 km',
      acceptedTypes: {
        en: 'Non-Annexure D tablets, antibiotics, cytotoxics (sealed), and clinic-issued sharps',
        te: 'యాంటీబయాటిక్స్, క్యాన్సర్ మందులు (సీల్ చేసినవి), మరియు వాడిన సూదులు',
        hi: 'एंटीबायोटिक्स, कैंसर दवाएं (सीलबंद), और क्लिनिक द्वारा दी गई सुइयां',
      },
      pharmacistAdvice: {
        en: 'Consult the outpatient pharmacist at the dispensary counter before dropping off sealed strips or vials.',
        te: 'సీల్ చేసిన మందుల స్ట్రిప్‌లు ఇచ్చే ముందు డిస్పెన్సరీ ఫార్మసిస్ట్‌ను సంప్రదించండి.',
        hi: 'सीलबंद पत्ते या शीशियां देने से पहले डिस्पेंसरी काउंटर पर फ़ार्मासिस्ट से सलाह लें।',
      },
      mapX: 145 + dx,
      mapY: 112 + dy,
    },
    {
      id: 'sim-retail-pharmacy',
      pinNumber: 2,
      type: 'retail_pharmacy',
      name: {
        en: `Authorised Community Pharmacy Drop-Box — ${cleaned} (Sample)`,
        te: `అధికారిక కమ్యూనిటీ ఫార్మసీ డ్రాప్-బాక్స్ — ${cleaned} (నమూనా)`,
        hi: `अधिकृत कम्युनिटी फ़ार्मेसी ड्रॉप-बॉक्स — ${cleaned} (नमूना)`,
      },
      address: {
        en: `Central Market Cross, ${cleaned} — Licensed Pharmacy Annexure A/B Partner`,
        te: `సెంట్రల్ మార్కెట్ క్రాస్, ${cleaned} — అనుబంధం A/B రిటైల్ ఫార్మసీ`,
        hi: `सेंट्रल मार्केट क्रॉस, ${cleaned} — लाइसेंस प्राप्त फ़ार्मेसी (अनुलग्नक A/B)`,
      },
      distanceKm: '1.4 km',
      acceptedTypes: {
        en: 'Expired household tablets, capsules, inhalers, and unused syrups in original packs',
        te: 'గడువు ముగిసిన ఇంటి మాత్రలు, క్యాప్సూల్స్, ఇన్‌హేలర్లు మరియు సిరప్‌లు',
        hi: 'मूल पैक में एक्सपायर घरेलू गोलियां, कैप्सूल, इन्हेलर और सिरप',
      },
      pharmacistAdvice: {
        en: 'Ask your local pharmacist if they maintain a CDSCO Annexure A/B expired-medicine return log.',
        te: 'మీ స్థానిక ఫార్మసిస్ట్ వద్ద CDSCO అనుబంధం A/B రిటర్న్ బాక్స్ ఉందో లేదో అడగండి.',
        hi: 'अपने स्थानीय फ़ार्मासिस्ट से पूछें कि क्या वे CDSCO अनुलग्नक A/B के तहत दवा वापसी स्वीकार करते हैं।',
      },
      mapX: 318 - dx,
      mapY: 96 + dy,
    },
    {
      id: 'sim-municipal-phc',
      pinNumber: 3,
      type: 'municipal_phc',
      name: {
        en: `Urban Primary Health Centre (UPHC) Collection Point — ${cleaned} (Sample)`,
        te: `అర్బన్ ప్రాథమిక ఆరోగ్య కేంద్రం (UPHC) సేకరణ కేంద్రం — ${cleaned} (నమూనా)`,
        hi: `शहरी प्राथमिक स्वास्थ्य केंद्र (UPHC) संग्रह केंद्र — ${cleaned} (नमूना)`,
      },
      address: {
        en: `Ward Health Office Complex, ${cleaned} — Local Health Authority Desk`,
        te: `వార్డు ఆరోగ్య కార్యాలయం, ${cleaned} — స్థానిక ఆరోగ్య అధికారి డెస్క్`,
        hi: `वार्ड स्वास्थ्य कार्यालय परिसर, ${cleaned} — स्थानीय स्वास्थ्य प्राधिकरण डेस्क`,
      },
      distanceKm: '2.1 km',
      acceptedTypes: {
        en: 'Household pharmaceutical returns routed to PCB-authorised treatment facilities',
        te: 'PCB ఆమోదించిన కేంద్రాలకు పంపే గృహ మందుల వ్యర్థాలు',
        hi: 'PCB-अनुमोदित उपचार केंद्रों को भेजे जाने वाले घरेलू दवा अपशिष्ट',
      },
      pharmacistAdvice: {
        en: 'Contact the health centre pharmacist or municipal helpline to confirm active collection days.',
        te: 'సేకరణ తేదీలను నిర్ధారించుకోవడానికి ఆరోగ్య కేంద్ర ఫార్మసిస్ట్‌ను సంప్రదించండి.',
        hi: 'सक्रिय संग्रह दिनों की पुष्टि के लिए स्वास्थ्य केंद्र के फ़ार्मासिस्ट से संपर्क करें।',
      },
      mapX: 282 + dx,
      mapY: 224 - dy,
    },
  ];

  return {
    searchedArea: cleaned,
    isPreset,
    centers,
  };
}
