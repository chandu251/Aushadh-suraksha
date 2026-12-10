import { MouseEvent, useCallback, useEffect, useState } from 'react';
import { ArrowRight, BookOpenCheck, Building2, MapPin } from 'lucide-react';
import { CollectionCenterLocatorSection } from './components/CollectionCenterLocatorSection';
import { CompleteAnnexuresSection } from './components/CompleteAnnexuresSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HouseholdVsHospitalSection } from './components/HouseholdVsHospitalSection';
import { OfficialGuidanceSection } from './components/OfficialGuidanceSection';
import { ProductSections } from './components/ProductSections';
import { ResultCard } from './components/ResultCard';
import { PhotoSearchState, SearchHero } from './components/SearchHero';
import { TRANSLATIONS } from './data/translations';
import { Language, SearchResult } from './types/medicine';
import { searchMedicine } from './utils/medicineSearch';
import {
  buildQueryFromPhotoExtraction,
  PhotoExtractionResult,
  preparePhotoForUpload,
} from './utils/photoSearch';

const LEGACY_HASH_ROUTES: Record<string, string> = {
  '#top': '/',
  '#search-section': '/',
  '#safety-section': '/home-vs-hospital',
  '#collection-locator': '/collection-map',
  '#annexure-d-section': '/annexures',
  '#official-guidance': '/official-guidance',
};

const APP_BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

const normalizePath = (path: string) => {
  const normalized = path.length > 1 ? path.replace(/\/+$/, '') : path;
  if (!APP_BASE_PATH) return normalized;
  if (normalized === APP_BASE_PATH) return '/';
  if (normalized.startsWith(`${APP_BASE_PATH}/`)) return normalized.slice(APP_BASE_PATH.length);
  return normalized;
};

const browserPathFor = (appPath: string) => `${APP_BASE_PATH}${appPath === '/' ? '/' : appPath}`;

interface PageBannerProps {
  title: string;
  description?: string;
  current: string;
}

function PageBanner({ title, description, current }: PageBannerProps) {
  return (
    <div className="page-banner">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{current}</span>
      </nav>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}

const homePages = [
  { href: '/home-vs-hospital', icon: Building2, title: 'Home vs Hospital', body: 'Understand the different disposal rules for households and healthcare facilities.' },
  { href: '/collection-map', icon: MapPin, title: 'Collection Map', body: 'Explore the locator prototype and guidance for checking local take-back options.' },
  { href: '/annexures', icon: BookOpenCheck, title: 'All Annexures', body: 'Browse medicine classifications and disposal methods in the CDSCO dataset.' },
];

export default function App() {
  const [pathname, setPathname] = useState(() => {
    const legacyRoute = LEGACY_HASH_ROUTES[window.location.hash];
    if (legacyRoute) {
      window.history.replaceState({}, '', browserPathFor(legacyRoute));
      return legacyRoute;
    }
    return normalizePath(window.location.pathname);
  });
  const [language, setLanguage] = useState<Language>('en');
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SearchResult | null>(null);
  const [photoState, setPhotoState] = useState<PhotoSearchState>({ status: 'idle' });
  const [fromPhotoSummary, setFromPhotoSummary] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  const navigate = useCallback((destination: string, focusSearch = false, replace = false) => {
    const nextPath = normalizePath(destination);
    const browserPath = browserPathFor(nextPath);
    if (replace) window.history.replaceState({}, '', browserPath);
    else if (normalizePath(window.location.pathname) !== nextPath || window.location.search) window.history.pushState({}, '', browserPath);
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (focusSearch) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        document.querySelector<HTMLInputElement>('[role="combobox"]')?.focus();
      }));
    }
  }, []);

  useEffect(() => {
    const legacyRoute = LEGACY_HASH_ROUTES[window.location.hash];
    if (legacyRoute) navigate(legacyRoute, false, true);
    const redirectLegacyHash = () => {
      const route = LEGACY_HASH_ROUTES[window.location.hash];
      if (!route) return;
      window.history.replaceState({}, '', browserPathFor(route));
      setPathname(route);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    const handlePopState = () => {
      const route = LEGACY_HASH_ROUTES[window.location.hash];
      if (route) {
        window.history.replaceState({}, '', browserPathFor(route));
        setPathname(route);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      setPathname(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', redirectLegacyHash);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', redirectLegacyHash);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [navigate]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Medicine Search',
      '/home-vs-hospital': 'Home vs Hospital',
      '/collection-map': 'Collection Map',
      '/annexures': 'All Annexures',
      '/official-guidance': 'Official Guidance',
      '/about': 'About Aushadh Suraksha',
    };
    document.title = `${titles[pathname] ?? 'Page not found'} | Aushadh Suraksha`;
  }, [pathname]);

  const handleAppNavigation = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target as HTMLElement;
    const anchor = target.closest('a');
    if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;

    let destination: string | undefined;
    const anchorHref = anchor.getAttribute('href') ?? '';
    const legacyDestination = LEGACY_HASH_ROUTES[anchorHref];
    if (anchorHref === '#collection-locator' && pathname === '/') {
      event.preventDefault();
      document.getElementById('collection-locator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (legacyDestination) destination = legacyDestination;
    else {
      const url = new URL(anchor.href, window.location.href);
      if (url.origin === window.location.origin && !url.hash) destination = normalizePath(url.pathname);
    }
    if (!destination) return;

    event.preventDefault();
    navigate(destination, anchor.dataset.focusSearch === 'true');
  };

  const handleSearch = (searchTerm: string, scrollToResult = false, clearPhoto = true) => {
    const trimmed = searchTerm.trim();
    if (!trimmed) return;
    const computed = searchMedicine(trimmed);
    setQuery(trimmed);
    setResult(computed);

    if (clearPhoto) {
      setPhotoState({ status: 'idle' });
      setFromPhotoSummary(null);
    }

    if (scrollToResult) {
      requestAnimationFrame(() => {
        document.getElementById('search-result-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleSelectIngredient = (ingredientName: string) => {
    const trimmed = ingredientName.trim();

    if (!trimmed) return;

    navigate('/');

    handleSearch(trimmed, false, true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document
          .getElementById('search-result-card')
          ?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
      });
    });
  };
  const handleResetSearch = () => {
    setQuery('');
    setResult(null);
    setPhotoState({ status: 'idle' });
    setFromPhotoSummary(null);
  };

  const handlePhotoSelect = async (file: File) => {
    let previewUrl: string | undefined;
    try {
      const prepared = await preparePhotoForUpload(file);
      previewUrl = prepared.previewUrl;
      setPhotoState({ status: 'loading', previewUrl });

      if (import.meta.env.VITE_STATIC_DEPLOYMENT === 'true') {
        throw new Error('Photo scanning is unavailable on GitHub Pages. Please type the medicine name instead.');
      }

      const response = await fetch(`${import.meta.env.BASE_URL}api/extract-medicine-from-photo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: prepared.imageBase64, mimeType: prepared.mimeType }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setPhotoState({ status: 'error', previewUrl, message: typeof payload?.error === 'string' ? payload.error : t.hero.photoServerError });
        return;
      }

      const outcome = buildQueryFromPhotoExtraction(payload as PhotoExtractionResult);
      if (!outcome.ok) {
        setPhotoState({
          status: 'error',
          previewUrl,
          message: outcome.reason === 'not_medicine' ? t.hero.photoNotMedicineError : t.hero.photoUnreadableError,
        });
        return;
      }

      setQuery(outcome.searchQuery);
      setFromPhotoSummary(outcome.detectedSummary);
      setPhotoState({ status: 'success', previewUrl, message: outcome.detectedSummary });
      handleSearch(outcome.searchQuery, false, false);
    } catch (err) {
      const isUnsupported = err instanceof Error && err.message === 'UNSUPPORTED_FILE_TYPE';
      setPhotoState({ status: 'error', previewUrl, message: isUnsupported ? t.hero.photoUnsupportedError : t.hero.photoServerError });
    }
  };

  const handleClearPhoto = () => {
    setPhotoState({ status: 'idle' });
    setFromPhotoSummary(null);
  };

  const page = (() => {
    if (pathname === '/') {
      return (
        <>
          <SearchHero
            t={t}
            language={language}
            onLanguageChange={setLanguage}
            query={query}
            onQueryChange={setQuery}
            onSearch={(term) => handleSearch(term)}
            photoState={photoState}
            onPhotoSelect={handlePhotoSelect}
            onClearPhoto={handleClearPhoto}
          />
          {result && <ResultCard result={result} language={language} t={t} onReset={handleResetSearch} onSelectSuggestion={handleSelectIngredient} fromPhotoSummary={fromPhotoSummary} />}
          <ProductSections language={language} mode="home" />
          <CollectionCenterLocatorSection t={t} language={language} />
          <ProductSections language={language} mode="supporting" />
          <section className="home-route-cards" aria-label="Explore Aushadh Suraksha">
            <div className="section-heading">
              <span className="section-kicker">EXPLORE THE GUIDE</span>
              <h2>More guidance for safer medicine disposal</h2>
            </div>
            <div className="home-route-grid">
              {homePages.map(({ href, icon: Icon, title, body }) => (
                <a className="home-route-card" key={href} href={href}>
                  <span className="home-route-icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="home-route-copy"><strong>{title}</strong><small>{body}</small></span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              ))}
              <a className="home-route-card" href="/official-guidance">
                <span className="home-route-icon"><BookOpenCheck size={20} aria-hidden="true" /></span>
                <span className="home-route-copy"><strong>Official Guidance</strong><small>Read the CDSCO reference and the app’s key public safety points.</small></span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </section>
        </>
      );
    }

    if (pathname === '/home-vs-hospital') return <><PageBanner title={t.nav.safety} current={t.nav.safety} /><HouseholdVsHospitalSection t={t} /></>;
    if (pathname === '/collection-map') return <><PageBanner title={t.nav.collectionLocator} current={t.nav.collectionLocator} /><CollectionCenterLocatorSection t={t} language={language} /></>;
    if (pathname === '/annexures') return <><PageBanner title={t.nav.annexures} current={t.nav.annexures} /><CompleteAnnexuresSection t={t} language={language} onSelectMedicine={handleSelectIngredient} /></>;
    if (pathname === '/official-guidance') return <><PageBanner title={t.nav.guidance} current={t.nav.guidance} /><OfficialGuidanceSection t={t} /></>;
    if (pathname === '/about') return <><PageBanner title="About Aushadh Suraksha" description="Aushadh Suraksha helps people identify medicines and find responsible disposal guidance grounded in CDSCO references." current="About" /><ProductSections language={language} mode="full" /></>;
    return (
      <section className="not-found-page">
        <span className="section-kicker">404 · PAGE NOT FOUND</span>
        <h1>We couldn’t find that page</h1>
        <p>The address may have changed. Return to medicine search to continue.</p>
        <a href="/" data-focus-search="true" className="not-found-link">Go to medicine search <ArrowRight size={17} /></a>
      </section>
    );
  })();

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900" onClick={handleAppNavigation}>
      <Header t={t} pathname={pathname} language={language} onLanguageChange={setLanguage} />
      <main className="flex-1">{page}</main>
      <Footer t={t} />
    </div>
  );
}
