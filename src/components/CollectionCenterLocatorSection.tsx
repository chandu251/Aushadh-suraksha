import React, { useId, useState } from 'react';
import {
  Building2,
  MapPin,
  Navigation,
  Search,
  Stethoscope,
} from 'lucide-react';
import { TranslationBundle } from '../data/translations';
import { Language } from '../types/medicine';
import {
  PRESET_CITIES,
  simulateLocationLookup,
} from '../utils/collectionLookup';

interface CollectionCenterLocatorSectionProps {
  t: TranslationBundle;
  language: Language;
}

export const CollectionCenterLocatorSection: React.FC<
  CollectionCenterLocatorSectionProps
> = ({ t, language }) => {
  const [locationInput, setLocationInput] = useState('Hyderabad (500032)');
  const [lookupResult, setLookupResult] = useState(() =>
    simulateLocationLookup('Hyderabad (500032)')
  );
  const [selectedCenterId, setSelectedCenterId] = useState<string>(
    'sim-hospital-desk'
  );
  const inputId = useId();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = simulateLocationLookup(locationInput);
    setLookupResult(next);
    if (next.centers[0]) {
      setSelectedCenterId(next.centers[0].id);
    }
  };

  const handlePresetClick = (presetQuery: string) => {
    setLocationInput(presetQuery);
    const next = simulateLocationLookup(presetQuery);
    setLookupResult(next);
    if (next.centers[0]) {
      setSelectedCenterId(next.centers[0].id);
    }
  };

  const selectedCenter =
    lookupResult.centers.find((c) => c.id === selectedCenterId) ||
    lookupResult.centers[0];

  return (
    <section
      id="collection-locator"
      data-testid="collection-center-locator"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 border-t border-slate-200"
    >
      {/* Section Header */}
      <div className="max-w-3xl mb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-900 mb-2">
          <MapPin className="w-4 h-4 text-teal-800 shrink-0" aria-hidden="true" />
          <span>{t.collectionLocator.mapBadgeLabel}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-2">
          {t.collectionLocator.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {t.collectionLocator.subtitle}
        </p>
      </div>

      {/* Simulated Location Search Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-5">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1 flex items-center">
            <label htmlFor={inputId} className="sr-only">
              {t.collectionLocator.inputLabel}
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={inputId}
              type="text"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              placeholder={t.collectionLocator.inputPlaceholder}
              className="w-full min-h-[46px] pl-10 pr-4 py-2 text-sm sm:text-base bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
            />
          </div>
          <button
            type="submit"
            className="min-h-[46px] px-5 py-2.5 bg-teal-800 hover:bg-teal-900 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.collectionLocator.searchButton}</span>
          </button>
        </form>

        {/* Preset Sample Cities */}
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
          <span className="text-slate-500 font-medium mr-1">
            {t.collectionLocator.presetsLabel}
          </span>
          {PRESET_CITIES.map((city) => {
            const active =
              lookupResult.searchedArea.toLowerCase() ===
              city.label.en.toLowerCase();
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => handlePresetClick(city.label.en)}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-teal-800 text-white border-teal-800'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-600 hover:text-teal-900'
                }`}
              >
                {city.label[language]}
              </button>
            );
          })}
        </div>

        {/* Map Placeholder + Simulated Centres Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
          {/* Interactive SVG Map Placeholder (7 cols) */}
          <div className="lg:col-span-7 space-y-2.5">
            <div className="relative w-full aspect-[16/10] bg-slate-100 border border-slate-200 rounded-xl overflow-hidden select-none">
              {/* Top Map Status Strip */}
              <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-2.5 py-1 bg-white/95 border border-slate-200 rounded-lg text-[11px] font-semibold text-slate-800 shadow-xs truncate">
                  {t.collectionLocator.mapAreaLabel}: {lookupResult.searchedArea}
                </span>
                <span className="px-2 py-1 bg-white/95 border border-slate-200 rounded-lg text-[11px] font-medium text-slate-600 shadow-xs tabular-nums shrink-0">
                  ~2.5 km radius
                </span>
              </div>

              {/* Clean Illustrative Street & Neighbourhood SVG Map */}
              <svg
                viewBox="0 0 480 300"
                className="w-full h-full block"
                role="img"
                aria-label={`${t.collectionLocator.mapBadgeLabel}: ${lookupResult.searchedArea}`}
              >
                <rect width="480" height="300" fill="#F1F5F9" />
                {/* Park & River contours */}
                <path
                  d="M0 245 Q130 220 220 250 T480 230 L480 300 L0 300 Z"
                  fill="#CCFBF1"
                  opacity="0.7"
                />
                <rect x="42" y="42" width="94" height="58" rx="8" fill="#DCFCE7" />
                <rect x="336" y="148" width="102" height="60" rx="8" fill="#DCFCE7" />

                {/* Minor Road Grid */}
                <g stroke="#E2E8F0" strokeWidth="4">
                  <line x1="0" y1="75" x2="480" y2="75" />
                  <line x1="0" y1="150" x2="480" y2="150" />
                  <line x1="0" y1="215" x2="480" y2="215" />
                  <line x1="95" y1="0" x2="95" y2="300" />
                  <line x1="210" y1="0" x2="210" y2="300" />
                  <line x1="340" y1="0" x2="340" y2="300" />
                </g>

                {/* Primary Arterial Roads */}
                <g stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round">
                  <line x1="15" y1="115" x2="465" y2="115" />
                  <line x1="240" y1="18" x2="240" y2="285" />
                  <path d="M55 265 Q180 175 410 55" fill="none" />
                </g>

                {/* Search Radius Ring */}
                <circle
                  cx="240"
                  cy="150"
                  r="95"
                  fill="#0F766E"
                  fillOpacity="0.06"
                  stroke="#0F766E"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />

                {/* Central User Searched Location Marker */}
                <circle cx="240" cy="150" r="7" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2.5" />

                {/* Map Scale Bar */}
                <g transform="translate(20, 272)">
                  <line x1="0" y1="0" x2="60" y2="0" stroke="#475569" strokeWidth="2" />
                  <line x1="0" y1="-3" x2="0" y2="3" stroke="#475569" strokeWidth="2" />
                  <line x1="60" y1="-3" x2="60" y2="3" stroke="#475569" strokeWidth="2" />
                  <text x="68" y="3" fontSize="10" fill="#475569" fontWeight="600">
                    1 km
                  </text>
                </g>
              </svg>

              {/* Clickable Collection Point Markers */}
              {lookupResult.centers.map((center) => {
                const isSelected = selectedCenter?.id === center.id;
                const leftPct = (center.mapX / 480) * 100;
                const topPct = (center.mapY / 300) * 100;

                return (
                  <button
                    key={center.id}
                    type="button"
                    onClick={() => setSelectedCenterId(center.id)}
                    aria-pressed={isSelected}
                    aria-label={`${center.pinNumber}. ${center.name[language]}`}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full font-bold text-sm flex items-center justify-center border-2 shadow-md transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 tabular-nums ${
                      isSelected
                        ? 'bg-teal-800 text-white border-white scale-110 z-20'
                        : 'bg-white text-teal-900 border-teal-700 hover:scale-105 z-10'
                    }`}
                  >
                    {center.pinNumber}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {t.collectionLocator.mapNotice}
            </p>
          </div>

          {/* Interactive Simulated Collection Centers List (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
              {t.collectionLocator.resultsTitle.replace(
                '{area}',
                lookupResult.searchedArea
              )}
            </h3>

            <div className="space-y-2.5">
              {lookupResult.centers.map((center) => {
                const isSelected = selectedCenter?.id === center.id;
                return (
                  <button
                    key={center.id}
                    type="button"
                    onClick={() => setSelectedCenterId(center.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                      isSelected
                        ? 'bg-teal-50/70 border-teal-700'
                        : 'bg-slate-50/70 border-slate-200 hover:border-teal-500'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                            isSelected
                              ? 'bg-teal-800 text-white'
                              : 'bg-slate-200 text-slate-800'
                          }`}
                        >
                          {center.pinNumber}
                        </span>
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-slate-900 leading-snug">
                            {center.name[language]}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {center.address[language]}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-teal-900 whitespace-nowrap shrink-0 tabular-nums">
                        {center.distanceKm}
                      </span>
                    </div>

                    {isSelected && (
                      <div className="pt-2 mt-1 border-t border-teal-200/70 space-y-1.5 text-xs text-slate-700">
                        <p>
                          <strong className="font-semibold text-slate-900">
                            {t.collectionLocator.acceptedLabel}:{' '}
                          </strong>
                          {center.acceptedTypes[language]}
                        </p>
                        <p className="text-teal-950">
                          <strong className="font-semibold">
                            {t.collectionLocator.pharmacistTipLabel}:{' '}
                          </strong>
                          {center.pharmacistAdvice[language]}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dedicated CDSCO Pharmacist Consultation Advice Bar */}
        <div className="pt-4 border-t border-slate-200 flex flex-col md:flex-row md:items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="font-display text-base font-bold text-slate-900">
              {t.collectionLocator.pharmacistGuidanceTitle}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              {t.collectionLocator.pharmacistChecklist.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Building2
                    className="w-4 h-4 text-teal-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-500 pt-1">
              {t.collectionLocator.simulatedDisclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
