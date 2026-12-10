import React from 'react';
import { BookOpenCheck, Languages, MapPin, ScanLine, Search, ShieldCheck, Sprout } from 'lucide-react';
import { Language } from '../types/medicine';

type Copy = {
  howKicker: string;
  how: string;
  howSub: string;
  steps: Array<{ title: string; body: string }>;
  differenceKicker: string;
  difference: string;
  differenceSub: string;
  features: Array<{ title: string; body: string; icon: React.ReactNode }>;
  healthKicker: string;
  healthTitle: string;
  healthBody: string;
  healthNote: string;
};

const ICONS = [Search, ScanLine, BookOpenCheck, Languages, ShieldCheck, MapPin];

const copy: Record<Language, Omit<Copy, 'features'>> = {
  en: {
    howKicker: 'HOW IT WORKS',
    how: 'A safer choice in three steps',
    howSub: 'Clear guidance starts with the medicine you have in hand.',
    steps: [
      { title: 'Identify', body: 'Search the medicine catalogue or scan a clear photo of its label.' },
      { title: 'Understand', body: 'Review the matched medicine and its CDSCO-based disposal guidance.' },
      { title: 'Act responsibly', body: 'Follow the medicine-specific steps. Check local options with the collection finder.' },
    ],
    differenceKicker: 'WHAT MAKES AUSHADH SURAKSHA DIFFERENT?',
    difference: 'Designed around safer decisions',
    differenceSub: 'Practical tools with clear limits and transparent sources.',
    healthKicker: 'ONE HEALTH · PEOPLE · ANIMALS · PLANET',
    healthTitle: 'Small actions. Healthier communities.',
    healthBody: 'Medicine disposal is part of protecting people, animals and the environment. Follow the specific guidance for each medicine, and use an authorised take-back route when one is available.',
    healthNote: 'The collection finder currently shows prototype location results. Confirm local availability before travelling.',
  },
  te: {
    howKicker: 'ఇది ఎలా పనిచేస్తుంది',
    how: 'మూడు దశల్లో సురక్షిత ఎంపిక',
    howSub: 'మీ వద్ద ఉన్న మందును గుర్తించడం ద్వారా స్పష్టమైన మార్గదర్శకం ప్రారంభమవుతుంది.',
    steps: [
      { title: 'గుర్తించండి', body: 'మందుల జాబితాలో వెతకండి లేదా లేబుల్ స్పష్టమైన ఫోటోను స్కాన్ చేయండి.' },
      { title: 'అర్థం చేసుకోండి', body: 'గుర్తించిన మందు మరియు CDSCO ఆధారిత పారవేత మార్గదర్శకాన్ని చూడండి.' },
      { title: 'బాధ్యతగా వ్యవహరించండి', body: 'మందుకు ఇచ్చిన దశలను అనుసరించండి. సేకరణ శోధకంతో స్థానిక ఎంపికలను చూడండి.' },
    ],
    differenceKicker: 'ఔషధ్ సురక్ష ప్రత్యేకత ఏమిటి?',
    difference: 'సురక్షిత నిర్ణయాల కోసం రూపొందించబడింది',
    differenceSub: 'స్పష్టమైన పరిమితులు మరియు పారదర్శక ఆధారాలతో ఉపయోగకరమైన సాధనాలు.',
    healthKicker: 'వన్ హెల్త్ · ప్రజలు · జంతువులు · భూమి',
    healthTitle: 'చిన్న చర్యలు. ఆరోగ్యకరమైన సమాజాలు.',
    healthBody: 'మందుల పారవేత ప్రజలు, జంతువులు మరియు పర్యావరణాన్ని రక్షించడంలో భాగం. ప్రతి మందుకు ఇచ్చిన మార్గదర్శకాన్ని అనుసరించండి; అందుబాటులో ఉంటే అధీకృత సేకరణ మార్గాన్ని ఉపయోగించండి.',
    healthNote: 'సేకరణ శోధకంలో ప్రస్తుతం నమూనా స్థాన ఫలితాలు కనిపిస్తాయి. వెళ్లే ముందు స్థానిక లభ్యతను నిర్ధారించండి.',
  },
  hi: {
    howKicker: 'यह कैसे काम करता है',
    how: 'तीन चरणों में सुरक्षित विकल्प',
    howSub: 'आपके पास मौजूद दवा की पहचान से स्पष्ट मार्गदर्शन शुरू होता है।',
    steps: [
      { title: 'पहचानें', body: 'दवा सूची में खोजें या लेबल की साफ़ तस्वीर स्कैन करें।' },
      { title: 'समझें', body: 'मिली हुई दवा और CDSCO-आधारित निपटान मार्गदर्शन देखें।' },
      { title: 'जिम्मेदारी से करें', body: 'दवा के लिए दिए गए चरण अपनाएँ। संग्रह खोजक में स्थानीय विकल्प देखें।' },
    ],
    differenceKicker: 'औषध सुरक्षा को क्या अलग बनाता है?',
    difference: 'सुरक्षित निर्णयों के लिए बनाया गया',
    differenceSub: 'स्पष्ट सीमाओं और पारदर्शी स्रोतों वाले उपयोगी उपकरण।',
    healthKicker: 'वन हेल्थ · लोग · जानवर · धरती',
    healthTitle: 'छोटे कदम। स्वस्थ समुदाय।',
    healthBody: 'दवा का सही निपटान लोगों, जानवरों और पर्यावरण की रक्षा का हिस्सा है। हर दवा के लिए दिए गए निर्देश अपनाएँ और उपलब्ध होने पर अधिकृत संग्रह मार्ग का उपयोग करें।',
    healthNote: 'संग्रह खोजक में अभी नमूना स्थान परिणाम दिखते हैं। जाने से पहले स्थानीय उपलब्धता की पुष्टि करें।',
  },
};

const featureBody: Record<Language, string[]> = {
  en: [
    'Search by brand, generic name or active ingredient in the local medicine catalogue.',
    'Gemini reads medicine labels through the configured server API; a network connection and API key are required.',
    'Disposal categories follow the app’s CDSCO dataset and deterministic matching rules.',
    'Choose English, Telugu or Hindi for translated guidance.',
    'Unmatched or unclear medicines are flagged for verification instead of receiving a guessed classification.',
    'The location finder is a prototype and does not confirm real collection-centre availability.',
  ],
  te: [
    'స్థానిక మందుల జాబితాలో బ్రాండ్, జనరిక్ పేరు లేదా క్రియాశీల పదార్థంతో వెతకండి.',
    'కాన్ఫిగర్ చేసిన సర్వర్ API ద్వారా Gemini మందుల లేబుళ్లను చదువుతుంది; ఇంటర్నెట్ మరియు API కీ అవసరం.',
    'పారవేత వర్గాలు యాప్‌లోని CDSCO డేటా మరియు నియమాల ఆధారిత సరిపోలికను అనుసరిస్తాయి.',
    'మార్గదర్శకానికి ఇంగ్లీష్, తెలుగు లేదా హిందీ ఎంచుకోండి.',
    'సరిపోలని లేదా స్పష్టత లేని మందులను ఊహించకుండా నిర్ధారణ అవసరమని చూపిస్తుంది.',
    'స్థాన శోధకము నమూనా మాత్రమే; నిజమైన సేకరణ కేంద్రం లభ్యతను నిర్ధారించదు.',
  ],
  hi: [
    'स्थानीय दवा सूची में ब्रांड, जेनेरिक नाम या सक्रिय घटक से खोजें।',
    'कॉन्फ़िगर किए गए सर्वर API से Gemini दवा लेबल पढ़ता है; नेटवर्क और API कुंजी आवश्यक हैं।',
    'निपटान श्रेणियाँ ऐप के CDSCO डेटा और नियम-आधारित मिलान पर आधारित हैं।',
    'मार्गदर्शन के लिए अंग्रेज़ी, तेलुगु या हिंदी चुनें।',
    'अज्ञात या अस्पष्ट दवाओं को अनुमानित वर्गीकरण के बजाय सत्यापन के लिए चिह्नित किया जाता है।',
    'स्थान खोजक एक प्रोटोटाइप है और वास्तविक संग्रह केंद्र की उपलब्धता की पुष्टि नहीं करता।',
  ],
};

export const ProductSections: React.FC<{ language: Language; mode?: 'home' | 'supporting' | 'full' }> = ({ language, mode = 'full' }) => {
  const t = copy[language];
  const bodies = featureBody[language];
  const titles: Record<Language, string[]> = {
    en: ['Medicine catalogue', 'Photo label reading', 'CDSCO-based guidance', 'Regional languages', 'Safety-first matching', 'Collection finder'],
    te: ['మందుల జాబితా', 'ఫోటో లేబుల్ పఠనం', 'CDSCO ఆధారిత మార్గదర్శకం', 'ప్రాంతీయ భాషలు', 'భద్రతకు ప్రాధాన్యం', 'సేకరణ శోధకము'],
    hi: ['दवा सूची', 'फ़ोटो लेबल पढ़ना', 'CDSCO-आधारित मार्गदर्शन', 'क्षेत्रीय भाषाएँ', 'सुरक्षा प्राथमिकता', 'संग्रह खोजक'],
  };
  const IconHealth = Sprout;

  return (
    <>
      {mode !== 'supporting' && <section className="product-section how-section" aria-labelledby="how-title">
        <div className="section-heading">
          <span className="section-kicker">{t.howKicker}</span>
          <h2 id="how-title">{t.how}</h2>
          <p>{t.howSub}</p>
        </div>
        <div className="steps-grid">
          {t.steps.map((step, index) => {
            const Icon = [Search, ShieldCheck, IconHealth][index];
            return (
              <article className="step-card" key={step.title}>
                <div className="step-index">0{index + 1}</div>
                <div className="step-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            );
          })}
        </div>
      </section>}

      {mode !== 'home' && <section className="product-section difference-section" aria-labelledby="difference-title">
        <div className="section-heading">
          <span className="section-kicker">{t.differenceKicker}</span>
          <h2 id="difference-title">{t.difference}</h2>
          <p>{t.differenceSub}</p>
        </div>
        <div className="features-grid">
          {bodies.map((body, index) => {
            const Icon = ICONS[index];
            return (
              <article className="feature-card" key={titles[language][index]}>
                <span className="feature-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                <h3>{titles[language][index]}</h3>
                <p>{body}</p>
              </article>
            );
          })}
        </div>
      </section>}

      {mode !== 'home' && <section className="health-section" aria-labelledby="health-title">
        <div className="health-visual" aria-hidden="true">
          <div className="health-orbit orbit-one" />
          <div className="health-orbit orbit-two" />
          <div className="health-globe"><span /><span /><span /></div>
          <div className="health-leaf leaf-one" />
          <div className="health-leaf leaf-two" />
          <div className="health-water"><i /><i /><i /></div>
        </div>
        <div className="health-copy">
          <span className="section-kicker">{t.healthKicker}</span>
          <h2 id="health-title">{t.healthTitle}</h2>
          <p>{t.healthBody}</p>
          <div className="health-note"><ShieldCheck size={17} aria-hidden="true" /><span>{t.healthNote}</span></div>
        </div>
      </section>}
    </>
  );
};
