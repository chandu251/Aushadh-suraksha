import React, { useMemo, useState } from 'react';
import { ArrowRight, Building2, FileText, Home, Layers, Search } from 'lucide-react';
import { ANNEXURE_D_INGREDIENTS } from '../data/annexureD';
import {
  CDSCO_ANNEXURES_OVERVIEW,
  CDSCO_ANNEXURE_C_METHODS,
} from '../data/cdscoAnnexures';
import { MEDICINE_DATABASE } from '../data/medicines';
import { TranslationBundle } from '../data/translations';
import { CdscoDisposalClass, Language } from '../types/medicine';

interface CompleteAnnexuresSectionProps {
  t: TranslationBundle;
  language: Language;
  onSelectMedicine: (name: string) => void;
}

type AnnexureTab = 'all_drugs' | 'annexure_c' | 'annexure_d' | 'annexures_ab';

const DISPLAY_CLASSES: CdscoDisposalClass[] = [
  'annexure_d_flush',
  'anti_infective',
  'cytotoxic',
  'controlled_non_flush',
  'aerosol_inhaler',
  'injectable_ampoule',
  'liquids_syrups',
  'antiseptic_topical',
  'solids_semisolids',
];

export const CompleteAnnexuresSection: React.FC<
  CompleteAnnexuresSectionProps
> = ({ t, language, onSelectMedicine }) => {
  const [activeTab, setActiveTab] = useState<AnnexureTab>('all_drugs');
  const [drugFilterText, setDrugFilterText] = useState('');
  const [selectedClassFilter, setSelectedClassFilter] = useState<
    CdscoDisposalClass | 'all'
  >('all');
  const [showAllDrugs, setShowAllDrugs] = useState(false);
  const [annexureDFilterText, setAnnexureDFilterText] = useState('');

  const verifiedMedicines = useMemo(
    () =>
      MEDICINE_DATABASE.filter(
        (record) => record.verificationStatus === 'verified'
      ),
    []
  );

  const filteredMedicines = useMemo(() => {
    const q = drugFilterText.trim().toLowerCase();
    return verifiedMedicines.filter((med) => {
      if (selectedClassFilter !== 'all' && med.cdscoClass !== selectedClassFilter) {
        return false;
      }
      if (!q) return true;
      const classDetail = CDSCO_ANNEXURE_C_METHODS[med.cdscoClass];
      return (
        med.genericName.toLowerCase().includes(q) ||
        med.brandNames.some((b) => b.toLowerCase().includes(q)) ||
        med.activeIngredients.some(
          (ing) =>
            ing.name.toLowerCase().includes(q) ||
            (ing.synonyms ?? []).some((s) => s.toLowerCase().includes(q))
        ) ||
        classDetail.categoryTitle[language].toLowerCase().includes(q)
      );
    });
  }, [drugFilterText, selectedClassFilter, verifiedMedicines, language]);

  const filteredAnnexureD = useMemo(() => {
    const q = annexureDFilterText.trim().toLowerCase();
    if (!q) return ANNEXURE_D_INGREDIENTS;
    return ANNEXURE_D_INGREDIENTS.filter(
      (item) =>
        item.canonicalName.toLowerCase().includes(q) ||
        item.aliases.some((alias) => alias.toLowerCase().includes(q))
    );
  }, [annexureDFilterText]);

  const tabs: Array<{ id: AnnexureTab; label: string }> = [
    { id: 'all_drugs', label: t.completeAnnexures.tabs.allDrugs },
    { id: 'annexure_c', label: t.completeAnnexures.tabs.annexureC },
    { id: 'annexure_d', label: t.completeAnnexures.tabs.annexureD },
    { id: 'annexures_ab', label: t.completeAnnexures.tabs.annexuresAB },
  ];

  return (
    <section
      id="annexure-d-section"
      data-testid="complete-annexures-section"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 border-t border-slate-200"
    >
      {/* Section Heading */}
      <div className="max-w-3xl mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-2">
          {t.completeAnnexures.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {t.completeAnnexures.subtitle}
        </p>
      </div>

      {/* Primary Interactive Tabs */}
      <div
        role="tablist"
        aria-label={t.completeAnnexures.title}
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 mb-6"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                isActive
                  ? 'bg-teal-800 text-white border-teal-800 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-teal-600 hover:text-teal-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: All Verified Drugs Across All Annexures */}
      {activeTab === 'all_drugs' && (
        <div role="tabpanel" data-testid="tabpanel-all-drugs" className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative w-full md:w-80">
              <label htmlFor="all-drugs-filter" className="sr-only">
                {t.completeAnnexures.allDrugsFilterPlaceholder}
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="all-drugs-filter"
                type="text"
                value={drugFilterText}
                onChange={(e) => setDrugFilterText(e.target.value)}
                placeholder={t.completeAnnexures.allDrugsFilterPlaceholder}
                className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
              />
            </div>

            <p className="text-xs font-medium text-slate-500 tabular-nums">
              {t.completeAnnexures.showingDrugsCount
                .replace('{count}', String(filteredMedicines.length))
                .replace('{total}', String(verifiedMedicines.length))}
            </p>
          </div>

          {/* Interactive Class Filter Controls */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedClassFilter('all')}
              className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                selectedClassFilter === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {t.completeAnnexures.allCategoryLabel}
            </button>
            {DISPLAY_CLASSES.map((cls) => {
              const isSelected = selectedClassFilter === cls;
              const info = CDSCO_ANNEXURE_C_METHODS[cls];
              return (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setSelectedClassFilter(cls)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer text-left ${
                    isSelected
                      ? 'bg-teal-50 text-teal-950 border-teal-700 font-semibold'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {info.categoryTitle[language]}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(showAllDrugs || selectedClassFilter !== 'all' || drugFilterText.trim().length > 0
              ? filteredMedicines
              : filteredMedicines.slice(0, 24)
            ).map((med) => {
              const method = CDSCO_ANNEXURE_C_METHODS[med.cdscoClass];
              const isFlush = med.cdscoClass === 'annexure_d_flush';
              const localizedForm =
                t.dosageForms[med.dosageFormKey] || med.dosageForm;

              return (
                <button
                  key={med.id}
                  type="button"
                  onClick={() => onSelectMedicine(med.genericName)}
                  className={`group text-left bg-white border rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                    isFlush
                      ? 'border-emerald-200 hover:border-emerald-500 hover:bg-emerald-50/30'
                      : 'border-red-200/80 hover:border-red-500 hover:bg-red-50/30'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                          {med.genericName}
                        </h3>
                        {med.brandNames.length > 0 && (
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {med.brandNames.slice(0, 4).join(' · ')}
                          </p>
                        )}
                      </div>
                      <span
                        className={`text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
                          isFlush ? 'text-emerald-800' : 'text-red-800'
                        }`}
                      >
                        <span>{t.completeAnnexures.clickForCard}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="text-xs font-medium text-slate-600 pt-1">
                      <span>{localizedForm}</span>
                      <span className="mx-1.5 text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className={isFlush ? 'text-emerald-800 font-semibold' : 'text-red-900 font-semibold'}>
                        {method.annexureBadge[language]}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 text-xs text-slate-700 space-y-1">
                    <div>
                      <span className="font-semibold text-slate-800">
                        {t.completeAnnexures.facilityRouteLabel}:{' '}
                      </span>
                      <span>{method.authorizedMethodTitle[language]}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {selectedClassFilter === 'all' &&
            drugFilterText.trim().length === 0 &&
            filteredMedicines.length > 24 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllDrugs((prev) => !prev)}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-teal-900 bg-white border border-slate-300 hover:border-teal-700 hover:bg-teal-50/40 rounded-xl transition-colors cursor-pointer"
                >
                  {showAllDrugs
                    ? t.completeAnnexures.showFewerDrugs
                    : t.completeAnnexures.showAllDrugs.replace(
                        '{count}',
                        String(filteredMedicines.length)
                      )}
                </button>
              </div>
            )}
        </div>
      )}

      {/* Tab 2: Annexure C Disposal Methods by Drug Class */}
      {activeTab === 'annexure_c' && (
        <div role="tabpanel" data-testid="tabpanel-annexure-c" className="space-y-8">
          <div className="grid grid-cols-1 gap-4">
            {DISPLAY_CLASSES.map((cls) => {
              const detail = CDSCO_ANNEXURE_C_METHODS[cls];
              const isFlush = cls === 'annexure_d_flush';

              return (
                <article
                  key={cls}
                  className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 border-b border-slate-100 pb-3">
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      {detail.categoryTitle[language]}
                    </h3>
                    <span
                      className={`text-xs font-semibold ${
                        isFlush ? 'text-emerald-800' : 'text-red-900'
                      }`}
                    >
                      {detail.annexureBadge[language]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                        <Home className="w-3.5 h-3.5 text-teal-800 shrink-0" aria-hidden="true" />
                        <span>{t.completeAnnexures.patientRouteLabel}</span>
                      </div>
                      <p className="text-slate-800 leading-relaxed">
                        {detail.patientAction[language]}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
                        <span>{t.completeAnnexures.facilityRouteLabel}</span>
                      </div>
                      <p className="font-semibold text-slate-900">
                        {detail.authorizedMethodTitle[language]}
                      </p>
                      <p className="text-slate-700 leading-relaxed">
                        {detail.authorizedMethodSteps[language]}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600">
                    <strong className="font-semibold text-slate-700">
                      {t.result.annexureMethodSection.whyMattersLabel}:{' '}
                    </strong>
                    {detail.environmentalReason[language]}
                  </p>

                  {detail.exampleDrugs.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-medium text-slate-500">
                        {t.completeAnnexures.exampleMedicinesLabel}
                      </span>
                      {detail.exampleDrugs.map((drugName) => (
                        <button
                          key={drugName}
                          type="button"
                          onClick={() => onSelectMedicine(drugName)}
                          className="min-h-[34px] px-2.5 py-1 text-xs font-semibold text-teal-900 bg-teal-50/70 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer"
                        >
                          {drugName}
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Core Technical Destruction Definitions from Annexure C */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
            <h3 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-teal-800 shrink-0" aria-hidden="true" />
              <span>{t.completeAnnexures.coreMethodsTitle}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
              {t.completeAnnexures.coreMethods.map((method) => (
                <div key={method.name} className="space-y-1">
                  <h4 className="font-semibold text-slate-900">{method.name}</h4>
                  <p className="text-slate-700 leading-relaxed">{method.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Annexure D — 17 Official Flush-List Ingredients */}
      {activeTab === 'annexure_d' && (
        <div role="tabpanel" data-testid="tabpanel-annexure-d" className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-xs font-medium text-slate-500 tabular-nums">
              {t.annexureSection.showingCount.replace(
                '{count}',
                String(filteredAnnexureD.length)
              )}
            </p>

            <div className="relative w-full md:w-72 shrink-0">
              <label htmlFor="annexure-filter" className="sr-only">
                {t.annexureSection.filterPlaceholder}
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="annexure-filter"
                type="text"
                value={annexureDFilterText}
                onChange={(e) => setAnnexureDFilterText(e.target.value)}
                placeholder={t.annexureSection.filterPlaceholder}
                className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredAnnexureD.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectMedicine(item.canonicalName)}
                className="group text-left bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 rounded-xl px-4 py-3.5 min-h-[56px] flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-sm sm:text-base text-slate-900 truncate">
                    <span className="text-slate-400 font-normal mr-1.5 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {item.canonicalName}
                  </div>
                  <div className="text-xs text-slate-500 truncate mt-0.5">
                    {item.commonForms.join(' · ')}
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-800 opacity-80 group-hover:opacity-100 inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                  <span className="hidden sm:inline">{t.annexureSection.clickHint}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Annexures A, B, C & D Framework Overview */}
      {activeTab === 'annexures_ab' && (
        <div role="tabpanel" data-testid="tabpanel-annexures-ab" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CDSCO_ANNEXURES_OVERVIEW.map((annex) => (
            <article
              key={annex.code}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-teal-900">
                <FileText className="w-4 h-4 text-teal-800 shrink-0" aria-hidden="true" />
                <span>{annex.code}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                {annex.title[language]}
              </h3>
              <p className="text-xs text-slate-500">
                <strong className="font-semibold text-slate-700">
                  {t.completeAnnexures.annexureABAudienceLabel}:{' '}
                </strong>
                {annex.audience[language]}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {annex.summary[language]}
              </p>
              <div className="pt-2 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-700 mb-2">
                  {t.completeAnnexures.annexureABKeyPointsLabel}
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {annex.keyRequirements[language].map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-teal-700 font-bold" aria-hidden="true">
                        •
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
