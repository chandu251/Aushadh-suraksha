import { AnnexureDIngredient } from '../types/medicine';

export const CDSCO_GUIDANCE_REFERENCE = {
  documentCode: 'WI/01/DCC-P-25',
  documentTitle: 'CDSCO Guidance Document on Disposal of Expired/Unused Drugs',
  publishedDate: '26 May 2025',
  authority: 'Central Drugs Standard Control Organisation (CDSCO), Ministry of Health & Family Welfare, Government of India',
  officialUrl: 'https://cdsco.gov.in/opencms/opencms/en/Notifications/Public-Notices/',
};

/**
 * The 17 official active ingredients listed in CDSCO Annexure D (Flush List)
 * per Guidance Document WI/01/DCC-P-25 (dated 26 May 2025).
 */
export const ANNEXURE_D_INGREDIENTS: AnnexureDIngredient[] = [
  {
    id: 'annex-fentanyl',
    canonicalName: 'Fentanyl',
    aliases: ['fentanyl', 'fentanyl transdermal', 'fentanyl base'],
    commonForms: ['Transdermal Patch', 'Injection', 'Lozenge'],
    patientNote: {
      en: 'Strong pain medicine. Even used patches contain enough medicine to harm a child or pet.',
      te: 'బలమైన నొప్పి మందు. వాడిన ప్యాచ్‌లో కూడా పిల్లలు లేదా పెంపుడు జంతువులకు హాని చేసేంత మందు ఉంటుంది.',
      hi: 'यह एक तेज़ दर्द की दवा है। इस्तेमाल किए गए पैच में भी बच्चों या पालतू जानवरों को नुकसान पहुँचाने जितनी दवा बची रहती है।',
    },
  },
  {
    id: 'annex-fentanyl-citrate',
    canonicalName: 'Fentanyl Citrate',
    aliases: ['fentanyl citrate'],
    commonForms: ['Injection', 'Lozenge', 'Buccal Tablet'],
    patientNote: {
      en: 'Potent opioid pain medicine. Accidental contact or swallowing can be life-threatening.',
      te: 'శక్తివంతమైన నొప్పి నివారిణి. అనుకోకుండా తాకినా లేదా మింగినా ప్రాణాపాయం కలగవచ్చు.',
      hi: 'यह एक शक्तिशाली दर्द निवारक दवा है। गलती से निगलने या संपर्क में आने से जान को खतरा हो सकता है।',
    },
  },
  {
    id: 'annex-morphine-sulfate',
    canonicalName: 'Morphine Sulfate',
    aliases: ['morphine sulfate', 'morphine sulphate', 'morphine'],
    commonForms: ['Tablet', 'Capsule', 'Oral Solution', 'Injection'],
    patientNote: {
      en: 'Strong opioid pain reliever that can cause dangerous breathing slowdown if taken accidentally.',
      te: 'బలమైన నొప్పి నివారిణి. ఇతరులు పొరపాటున తీసుకుంటే శ్వాస ఆగిపోయే ప్రమాదం ఉంది.',
      hi: 'यह एक तेज़ दर्द की दवा है, जिसे गलती से लेने पर सांस रुकने का गंभीर खतरा हो सकता है।',
    },
  },
  {
    id: 'annex-buprenorphine',
    canonicalName: 'Buprenorphine',
    aliases: ['buprenorphine'],
    commonForms: ['Transdermal Patch', 'Sublingual Film', 'Tablet'],
    patientNote: {
      en: 'Used for severe pain or dependence treatment; unsafe if found by children or pets.',
      te: 'తీవ్రమైన నొప్పి లేదా చికిత్స కోసం వాడే మందు; పిల్లలకు దొరికితే ప్రమాదకరం.',
      hi: 'गंभीर दर्द या चिकित्सा उपचार में उपयोग की जाने वाली दवा; बच्चों या पालतू जानवरों के लिए खतरनाक है।',
    },
  },
  {
    id: 'annex-buprenorphine-hcl',
    canonicalName: 'Buprenorphine Hydrochloride',
    aliases: ['buprenorphine hydrochloride', 'buprenorphine hcl'],
    commonForms: ['Sublingual Tablet', 'Injection'],
    patientNote: {
      en: 'Potent opioid salt form; prompt flushing prevents accidental poisoning if take-back is unavailable.',
      te: 'శక్తివంతమైన మందు; టేక్-బ్యాక్ లేనప్పుడు వెంటనే ఫ్లష్ చేయడం ద్వారా ప్రమాదాలను నివారించవచ్చు.',
      hi: 'यह एक शक्तिशाली दवा है; यदि टेक-बैक केंद्र उपलब्ध न हो तो तुरंत फ्लश करने से दुर्घटना रोकी जा सकती है।',
    },
  },
  {
    id: 'annex-methylphenidate',
    canonicalName: 'Methylphenidate',
    aliases: ['methylphenidate', 'methylphenidate hydrochloride', 'methylphenidate hcl'],
    commonForms: ['Tablet', 'Extended-Release Capsule', 'Patch'],
    patientNote: {
      en: 'Stimulant medicine with high risk of misuse or heart effects if swallowed by others.',
      te: 'ఇతరులు పొరపాటున లేదా దుర్వినియోగంగా తీసుకుంటే గుండెపై తీవ్ర ప్రభావం చూపే మందు.',
      hi: 'यह एक उत्तेजक दवा है जिसके गलत इस्तेमाल या गलती से निगलने पर गंभीर नुकसान हो सकता है।',
    },
  },
  {
    id: 'annex-meperidine-hcl',
    canonicalName: 'Meperidine Hydrochloride',
    aliases: ['meperidine hydrochloride', 'meperidine hcl', 'meperidine', 'pethidine hydrochloride', 'pethidine'],
    commonForms: ['Tablet', 'Injection', 'Syrup'],
    patientNote: {
      en: 'Also known as Pethidine. Can be fatal in even a single accidental dose.',
      te: 'పెథిడిన్ అని కూడా పిలుస్తారు. ఒక్క మోతాదు పొరపాటున తీసుకున్నా ప్రాణాంతకం కావచ్చు.',
      hi: 'इसे पेथिडीन के नाम से भी जाना जाता है। इसकी एक भी खुराक गलती से लेना जानलेवा हो सकता है।',
    },
  },
  {
    id: 'annex-diazepam',
    canonicalName: 'Diazepam',
    aliases: ['diazepam', 'diazepam rectal gel'],
    commonForms: ['Tablet', 'Injection', 'Rectal Gel', 'Oral Solution'],
    patientNote: {
      en: 'Sedative medicine; accidental ingestion can cause severe drowsiness or breathing trouble.',
      te: 'నిద్ర లేదా ఆందోళన కోసం వాడే మందు; పొరపాటున తీసుకుంటే తీవ్ర మత్తు లేదా శ్వాస సమస్యలు రావచ్చు.',
      hi: 'यह एक शांत करने वाली दवा है; गलती से लेने पर अत्यधिक नींद या सांस लेने में दिक्कत हो सकती है।',
    },
  },
  {
    id: 'annex-hydromorphone-hcl',
    canonicalName: 'Hydromorphone Hydrochloride',
    aliases: ['hydromorphone hydrochloride', 'hydromorphone hcl', 'hydromorphone'],
    commonForms: ['Tablet', 'Oral Liquid', 'Injection'],
    patientNote: {
      en: 'Very strong opioid painkiller; must never end up in household trash.',
      te: 'చాలా శక్తివంతమైన నొప్పి మందు; ఎప్పుడూ ఇంటి చెత్తలో పడేయకూడదు.',
      hi: 'यह बहुत तेज़ दर्द निवारक दवा है; इसे कभी भी घर के कूड़ेदान में नहीं फेंकना चाहिए।',
    },
  },
  {
    id: 'annex-methadone-hcl',
    canonicalName: 'Methadone Hydrochloride',
    aliases: ['methadone hydrochloride', 'methadone hcl', 'methadone'],
    commonForms: ['Tablet', 'Oral Solution'],
    patientNote: {
      en: 'Long-acting opioid; even small leftover amounts can be fatal to children.',
      te: 'దీర్ఘకాలం పనిచేసే నొప్పి మందు; మిగిలిన కొద్ది మోతాదు కూడా పిల్లలకు ప్రాణాంతకం.',
      hi: 'लंबे समय तक असर करने वाली दवा; बची हुई थोड़ी मात्रा भी बच्चों के लिए जानलेवा हो सकती है।',
    },
  },
  {
    id: 'annex-hydrocodone-bitartrate',
    canonicalName: 'Hydrocodone Bitartrate',
    aliases: ['hydrocodone bitartrate', 'hydrocodone'],
    commonForms: ['Tablet', 'Capsule', 'Syrup'],
    patientNote: {
      en: 'Opioid pain or cough medicine included in the flush list to prevent accidental overdose.',
      te: 'అనుకోకుండా ఎక్కువ మోతాదు తీసుకోకుండా నివారించడానికి ఫ్లష్ జాబితాలో చేర్చబడిన మందు.',
      hi: 'गलती से होने वाले ओवरडोज़ को रोकने के लिए इसे फ्लश सूची में शामिल किया गया है।',
    },
  },
  {
    id: 'annex-tapentadol',
    canonicalName: 'Tapentadol',
    aliases: ['tapentadol', 'tapentadol hydrochloride', 'tapentadol hcl'],
    commonForms: ['Tablet', 'Extended-Release Tablet'],
    patientNote: {
      en: 'Prescription painkiller that can seriously harm children, pets, or other adults.',
      te: 'డాక్టర్ సూచించిన నొప్పి మందు; పిల్లలు లేదా ఇతరులకు తీవ్ర హాని చేయగలదు.',
      hi: 'यह एक प्रिस्क्रिप्शन दर्द निवारक है जो बच्चों, पालतू जानवरों या अन्य लोगों को गंभीर नुकसान पहुँचा सकती है।',
    },
  },
  {
    id: 'annex-oxymorphone-hcl',
    canonicalName: 'Oxymorphone Hydrochloride',
    aliases: ['oxymorphone hydrochloride', 'oxymorphone hcl', 'oxymorphone'],
    commonForms: ['Tablet', 'Extended-Release Tablet'],
    patientNote: {
      en: 'Potent opioid pain medicine; rapid safe removal from the home is essential.',
      te: 'శక్తివంతమైన నొప్పి మందు; ఇంటి నుండి వెంటనే సురక్షితంగా తొలగించడం అవసరం.',
      hi: 'यह एक शक्तिशाली दर्द की दवा है; घर से इसका तुरंत सुरक्षित निपटान आवश्यक है।',
    },
  },
  {
    id: 'annex-oxycodone',
    canonicalName: 'Oxycodone',
    aliases: ['oxycodone'],
    commonForms: ['Tablet', 'Capsule', 'Oral Solution'],
    patientNote: {
      en: 'Strong opioid painkiller; dangerous if accidentally swallowed.',
      te: 'బలమైన నొప్పి నివారిణి; పొరపాటున మింగితే చాలా ప్రమాదకరం.',
      hi: 'तेज़ दर्द की दवा; गलती से निगलने पर बहुत खतरनाक हो सकती है।',
    },
  },
  {
    id: 'annex-oxycodone-hcl',
    canonicalName: 'Oxycodone Hydrochloride',
    aliases: ['oxycodone hydrochloride', 'oxycodone hcl'],
    commonForms: ['Tablet', 'Capsule', 'Oral Concentrate'],
    patientNote: {
      en: 'Salt form of Oxycodone listed in Annexure D to prevent fatal household exposure.',
      te: 'ఇంట్లో ప్రమాదవశాత్తూ ఎవరూ తీసుకోకుండా నిరోధించడానికి అనుబంధం D లో చేర్చబడిన మందు.',
      hi: 'घर में गलती से किसी के संपर्क में आने से रोकने के लिए इसे अनुलग्नक D में रखा गया है।',
    },
  },
  {
    id: 'annex-sodium-oxybate',
    canonicalName: 'Sodium Oxybate',
    aliases: ['sodium oxybate', 'gamma-hydroxybutyrate', 'ghb sodium'],
    commonForms: ['Oral Solution'],
    patientNote: {
      en: 'Central nervous system depressant; severe danger if misused or swallowed accidentally.',
      te: 'నాడీ వ్యవస్థపై ప్రభావం చూపే మందు; దుర్వినియోగం లేదా పొరపాటున తీసుకుంటే తీవ్ర ప్రమాదం.',
      hi: 'यह तंत्रिका तंत्र को प्रभावित करने वाली दवा है; गलती से लेने या दुरुपयोग से गंभीर खतरा हो सकता है।',
    },
  },
  {
    id: 'annex-tramadol',
    canonicalName: 'Tramadol',
    aliases: ['tramadol', 'tramadol hydrochloride', 'tramadol hcl'],
    commonForms: ['Tablet', 'Capsule', 'Injection', 'Drops'],
    patientNote: {
      en: 'Commonly prescribed opioid painkiller; unsafe in household trash around children or pets.',
      te: 'సాధారణంగా సూచించే నొప్పి మందు; పిల్లలు, పెంపుడు జంతువులు ఉన్న ఇంట్లో చెత్తలో వేయకూడదు.',
      hi: 'यह आमतौर पर दी जाने वाली दर्द की दवा है; इसे घर के कूड़े में फेंकना बच्चों और पालतू जानवरों के लिए असुरक्षित है।',
    },
  },
];
