import React, { useEffect, useId, useRef, useState } from 'react';
import { Camera, Loader2, Search, X } from 'lucide-react';
import { AutocompleteSuggestion, Language } from '../types/medicine';
import { TranslationBundle } from '../data/translations';
import { getAutocompleteSuggestions } from '../utils/medicineSearch';
import { LanguageSelector } from './LanguageSelector';

const heroCopy = {
  en: { eyebrow: 'Unused Medicines. A Safer Tomorrow.', support: 'Search, scan and discover how to dispose of your medicines responsibly.', placeholder: 'Medicine name or ingredient' },
  te: { eyebrow: 'వాడని మందులు. సురక్షితమైన రేపు.', support: 'మీ మందులను బాధ్యతగా ఎలా పారవేయాలో వెతకండి, స్కాన్ చేయండి, తెలుసుకోండి.', placeholder: 'మందు పేరు లేదా పదార్థం' },
  hi: { eyebrow: 'अनुपयोगी दवाएँ। सुरक्षित कल।', support: 'अपनी दवाओं का जिम्मेदारी से निपटान कैसे करें—खोजें, स्कैन करें और जानें।', placeholder: 'दवा का नाम या घटक' },
};

export interface PhotoSearchState {
  status: 'idle' | 'loading' | 'success' | 'error';
  previewUrl?: string;
  message?: string;
}

interface SearchHeroProps {
  t: TranslationBundle;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  query: string;
  onQueryChange: (val: string) => void;
  onSearch: (searchTerm: string) => void;
  photoState: PhotoSearchState;
  onPhotoSelect: (file: File) => void;
  onClearPhoto: () => void;
}

const QUICK_EXAMPLES = [
  { label: 'Tramadol', value: 'Tramadol' },
  { label: 'Ultracet', value: 'Ultracet' },
  { label: 'Augmentin 625 Duo', value: 'Augmentin 625 Duo' },
  { label: 'Methotrexate', value: 'Methotrexate' },
  { label: 'Dolo 650', value: 'Dolo 650' },
  { label: 'Saridon', value: 'Saridon' },
];

export const SearchHero: React.FC<SearchHeroProps> = ({
  t,
  language,
  onLanguageChange,
  query,
  onQueryChange,
  onSearch,
  photoState,
  onPhotoSelect,
  onClearPhoto,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const inputId = useId();
  const fileInputId = useId();

  const suggestions: AutocompleteSuggestion[] = query.trim().length > 0
    ? getAutocompleteSuggestions(query, 7)
    : [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      inputRef.current?.focus();
      return;
    }
    setIsOpen(false);
    setActiveIndex(-1);
    onSearch(query.trim());
  };

  const handleSelectSuggestion = (suggestion: AutocompleteSuggestion) => {
    onQueryChange(suggestion.queryValue);
    setIsOpen(false);
    setActiveIndex(-1);
    onSearch(suggestion.queryValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      handleSelectSuggestion(suggestions[activeIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <section
      id="search-section"
      className="hero-section w-full"
    >
      <div className="hero-inner">
        <div className="hero-topline">
          <p className="hero-brandline">{t.brandSubline}</p>
          <LanguageSelector language={language} onChange={onLanguageChange} />
        </div>

        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span aria-hidden="true" />{heroCopy[language].eyebrow}</p>
            <h1 className="font-display hero-title">{t.hero.heading}</h1>
            <p className="hero-description">{heroCopy[language].support}</p>

            {/* Prominent Accessible Search Bar with Autocomplete */}
            <div ref={containerRef} className="hero-search-wrap">
              <form
                onSubmit={handleSubmit}
                role="search"
                className="flex flex-col sm:flex-row gap-3 bg-white p-2 sm:p-2.5 rounded-2xl border border-slate-300 shadow-sm focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-700/15 transition-all"
              >
                <div className="relative flex-1 min-w-0 flex items-center">
                  <label htmlFor={inputId} className="sr-only">
                    {t.hero.inputLabel}
                  </label>
                  <Search
                    className="w-5 h-5 text-slate-400 ml-3 shrink-0 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={inputRef}
                    id={inputId}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      onQueryChange(e.target.value);
                      setIsOpen(true);
                      setActiveIndex(-1);
                    }}
                    onFocus={() => {
                      if (query.trim().length > 0) setIsOpen(true);
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder={heroCopy[language].placeholder}
                    autoComplete="off"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={isOpen && suggestions.length > 0}
                    aria-controls={listboxId}
                    aria-activedescendant={
                      activeIndex >= 0 && suggestions[activeIndex]
                        ? `suggestion-${suggestions[activeIndex].id}`
                        : undefined
                    }
                    className="w-full min-h-[48px] px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                  />
                  {query.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onQueryChange('');
                        setIsOpen(false);
                        inputRef.current?.focus();
                      }}
                      aria-label={t.hero.clearSearch}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto min-w-0">
                  <input
                    ref={fileInputRef}
                    id={fileInputId}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                    capture="environment"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setIsOpen(false);
                        onPhotoSelect(file);
                      }
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title={language === 'te' ? 'మందు ఫోటోను స్కాన్ చేయండి లేదా అప్‌లోడ్ చేయండి' : language === 'hi' ? 'दवा की फ़ोटो स्कैन करें या अपलोड करें' : 'Scan or upload medicine photo'}
                    disabled={photoState.status === 'loading'}
                    className="w-full sm:w-auto min-w-0 min-h-[48px] px-3 py-3 bg-slate-100 hover:bg-slate-200/80 disabled:opacity-60 text-slate-800 border border-slate-200 font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-normal text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    {photoState.status === 'loading' ? (
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                    ) : (
                      <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{t.hero.photoButton}</span>
                  </button>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-w-0 min-h-[48px] px-4 py-3 bg-teal-800 hover:bg-teal-900 active:scale-[0.99] text-white font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-2 whitespace-normal text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.hero.searchButton}</span>
                  </button>
                </div>
              </form>

              {/* Inline Photo Search Status Banner */}
              {photoState.status !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="photo-search-status"
                  className={`mt-3 px-4 py-3 rounded-xl border flex items-center justify-between gap-3 text-xs sm:text-sm ${photoState.status === 'error'
                      ? 'bg-amber-50 border-amber-200 text-amber-950'
                      : photoState.status === 'loading'
                        ? 'bg-teal-50/70 border-teal-200 text-teal-950'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {photoState.previewUrl && (
                      <img
                        src={photoState.previewUrl}
                        alt="Uploaded medicine pack preview"
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      {photoState.status === 'loading' ? (
                        <span className="font-medium inline-flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                          <span>{t.hero.photoReading}</span>
                        </span>
                      ) : photoState.status === 'success' ? (
                        <span className="block truncate">
                          <strong className="font-semibold text-slate-900 mr-1">
                            {t.hero.photoDetectedPrefix}
                          </strong>
                          <span>{photoState.message}</span>
                        </span>
                      ) : (
                        <span className="font-medium">{photoState.message}</span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClearPhoto}
                    aria-label={t.hero.photoClear}
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-lg transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Autocomplete Dropdown */}
              {isOpen && suggestions.length > 0 && (
                <div
                  id={listboxId}
                  role="listbox"
                  aria-label={t.hero.autocompleteHeader}
                  className="absolute z-30 left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden"
                >
                  <div className="px-4 py-2 text-xs font-semibold text-slate-500 bg-slate-50 border-b border-slate-100">
                    {t.hero.autocompleteHeader}
                  </div>
                  <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {suggestions.map((suggestion, index) => {
                      const isSelected = index === activeIndex;
                      return (
                        <li key={suggestion.id} role="presentation">
                          <button
                            id={`suggestion-${suggestion.id}`}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => handleSelectSuggestion(suggestion)}
                            className={`w-full text-left px-4 py-3 min-h-[48px] flex items-center justify-between gap-3 transition-colors cursor-pointer ${isSelected ? 'bg-teal-50' : 'hover:bg-slate-50'
                              }`}
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-sm sm:text-base text-slate-900 truncate">
                                {suggestion.label}
                              </div>
                              <div className="text-xs sm:text-sm text-slate-500 truncate">
                                {suggestion.sublabel}
                              </div>
                            </div>
                            <div className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                              {suggestion.isDoubtful ? (
                                <span className="text-amber-800 font-semibold">
                                  {t.hero.verifyTag}
                                </span>
                              ) : suggestion.isAnnexureD ? (
                                <span className="text-emerald-800 font-semibold">
                                  {t.hero.annexureTag}
                                </span>
                              ) : (
                                <span className="text-red-800 font-semibold">
                                  {t.hero.notFlushTag}
                                </span>
                              )}
                              {suggestion.isCombination ? (
                                <>
                                  <span className="mx-1.5" aria-hidden="true">
                                    ·
                                  </span>
                                  <span>{t.hero.comboTag}</span>
                                </>
                              ) : null}
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Quick-Try Example Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
                <span className="text-slate-500 font-medium mr-1">
                  {t.hero.quickExamplesLabel}
                </span>
                {QUICK_EXAMPLES.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => {
                      onQueryChange(item.value);
                      setIsOpen(false);
                      onSearch(item.value);
                    }}
                    className="min-h-[36px] px-3 py-1.5 text-xs sm:text-sm font-medium text-teal-900 bg-white border border-slate-200 hover:border-teal-600 hover:bg-teal-50/50 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="hero-art-wrap">
            <img
              src="/src/assets/medicine-disposal-hero.svg"
              alt={language === 'te' ? 'అధీకృత మందుల సేకరణ పెట్టె, మందుల ప్యాక్‌లు మరియు భూమి చిత్రం' : language === 'hi' ? 'अधिकृत दवा संग्रह बॉक्स, दवा पैक और पृथ्वी का चित्र' : 'Illustration of an authorised medicine collection box, medicine packs and the Earth'}
              className="hero-art"
              fetchPriority="high"
            />
            <div className="hero-art-note">
              <span className="hero-art-dot" />
              <span className="hero-art-note-copy">
                <strong>Aushadh Suraksha</strong>
                <small>{language === 'te' ? 'ఆరోగ్యం · పచ్చని భూమి' : language === 'hi' ? 'स्वास्थ्य · हरी धरती' : 'Medicine safety · A healthier Earth'}</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
