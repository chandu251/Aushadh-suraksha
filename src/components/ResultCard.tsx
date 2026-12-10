import React, { useEffect, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Building2,
  Camera,
  CheckCircle2,
  ChevronDown,
  Layers,
  MapPin,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { ANNEXURE_D_INGREDIENTS } from '../data/annexureD';
import { CDSCO_ANNEXURE_C_METHODS } from '../data/cdscoAnnexures';
import { TranslationBundle } from '../data/translations';
import { Language, SearchResult } from '../types/medicine';
import { InfoTooltip } from './InfoTooltip';

interface ResultCardProps {
  result: SearchResult;
  language: Language;
  t: TranslationBundle;
  onReset: () => void;
  onSelectSuggestion?: (name: string) => void;
  fromPhotoSummary?: string | null;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  result,
  language,
  t,
  onReset,
  onSelectSuggestion,
  fromPhotoSummary,
}) => {
  const [whyExpanded, setWhyExpanded] = useState(false);

  // Collapse the expandable detail whenever a new search result appears
  useEffect(() => {
    setWhyExpanded(false);
  }, [result.query, result.medicineName, result.category, result.matchType]);

  const themeColor: 'green' | 'orange' | 'red' =
    result.category === 'annexure_d'
      ? 'green'
      : result.category === 'requires_verification' && result.matchType === 'ambiguous_brand'
        ? 'orange'
        : 'red';

  const isNotListedInCdsco =
    result.category === 'requires_verification' && result.matchType === 'not_found';

  const theme =
    themeColor === 'green'
      ? {
          cardBg: 'bg-emerald-50/40',
          cardBorder: 'border-emerald-300',
          headerBg: 'bg-emerald-100/75',
          headerBorder: 'border-emerald-200',
          statusText: 'text-emerald-950',
          iconColor: 'text-emerald-700',
          accentText: 'text-emerald-900',
          bulletBg: 'bg-emerald-700',
          Icon: CheckCircle2,
          badgeLabel: t.result.cdscoStatusLabel,
          statusTitle: t.result.annexureD.badge,
          instructions: t.result.annexureD.instructions,
          precautions: t.result.annexureD.precautions,
          whyText: t.result.annexureD.whyRecommended,
        }
      : themeColor === 'orange'
        ? {
            cardBg: 'bg-amber-50/50',
            cardBorder: 'border-amber-300',
            headerBg: 'bg-amber-100/80',
            headerBorder: 'border-amber-200',
            statusText: 'text-amber-950',
            iconColor: 'text-amber-700',
            accentText: 'text-amber-900',
            bulletBg: 'bg-amber-700',
            Icon: AlertTriangle,
            badgeLabel: t.result.requiresVerification.badge,
            statusTitle: t.result.requiresVerification.headline,
            instructions: t.result.requiresVerification.instructions,
            precautions: t.result.requiresVerification.precautions,
            whyText: t.result.requiresVerification.whyRecommended,
          }
        : isNotListedInCdsco
          ? {
              cardBg: 'bg-red-50/50',
              cardBorder: 'border-red-300',
              headerBg: 'bg-red-100/80',
              headerBorder: 'border-red-200',
              statusText: 'text-red-950',
              iconColor: 'text-red-700',
              accentText: 'text-red-900',
              bulletBg: 'bg-red-700',
              Icon: AlertOctagon,
              badgeLabel: t.result.notFoundInCdsco.badge,
              statusTitle: t.result.notFoundInCdsco.headline,
              instructions: t.result.notFoundInCdsco.instructions,
              precautions: t.result.notFoundInCdsco.precautions,
              whyText: t.result.notFoundInCdsco.whyRecommended,
            }
          : {
              cardBg: 'bg-red-50/40',
              cardBorder: 'border-red-300',
              headerBg: 'bg-red-100/75',
              headerBorder: 'border-red-200',
              statusText: 'text-red-950',
              iconColor: 'text-red-700',
              accentText: 'text-red-900',
              bulletBg: 'bg-red-700',
              Icon: AlertOctagon,
              badgeLabel: t.result.cdscoStatusLabel,
              statusTitle: t.result.notAnnexureD.badge,
              instructions: t.result.notAnnexureD.instructions,
              precautions: t.result.notAnnexureD.precautions,
              whyText: t.result.notAnnexureD.whyRecommended,
            };

  const StatusIcon = theme.Icon;
  const localizedDosageForm =
    t.dosageForms[result.dosageFormKey] || result.dosageForm || t.result.notSpecified;

  const matchedDetails = ANNEXURE_D_INGREDIENTS.filter((entry) =>
    result.matchedAnnexureDIngredients.includes(entry.canonicalName)
  );
  const annexureMethod = CDSCO_ANNEXURE_C_METHODS[result.cdscoClass];

  return (
    <section
      id="search-result-card"
      aria-live="polite"
      data-testid="disposal-result-card"
      data-category={result.category}
      data-theme-color={themeColor}
      className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4"
    >
      <article
        className={`rounded-2xl border ${theme.cardBorder} ${theme.cardBg} shadow-sm`}
      >
        {/* Colour-coded Status Banner */}
        <div
          className={`px-5 py-4 sm:px-7 sm:py-5 ${theme.headerBg} border-b ${theme.headerBorder} rounded-t-2xl flex items-start gap-3.5`}
        >
          <StatusIcon
            className={`w-6 h-6 mt-0.5 shrink-0 ${theme.iconColor}`}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 mb-1">
              <span className={`text-xs font-semibold ${theme.accentText}`}>
                {theme.badgeLabel}
              </span>
              <InfoTooltip
                term={t.result.tooltips.annexureD.term}
                explanation={t.result.tooltips.annexureD.explanation}
                triggerLabel={t.result.tooltips.annexureD.triggerLabel}
              />
            </div>
            <h2
              className={`font-display text-lg sm:text-xl font-bold leading-snug ${theme.statusText}`}
            >
              {theme.statusTitle}
            </h2>
            {result.verificationNote?.[language] && (
              <p className="mt-1.5 text-sm text-amber-950/90 leading-relaxed">
                {result.verificationNote[language]}
              </p>
            )}
            {themeColor === 'orange' &&
              result.suggestedMatches &&
              result.suggestedMatches.length > 0 &&
              onSelectSuggestion && (
                <div className="mt-3 pt-2.5 border-t border-amber-200/80">
                  <p className="text-xs font-semibold text-amber-950 mb-2">
                    {t.result.doubtfulDidYouMean}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {result.suggestedMatches.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => onSelectSuggestion(suggestion)}
                        className="min-h-[38px] px-3 py-1.5 text-xs sm:text-sm font-semibold text-amber-950 bg-white border border-amber-300 hover:bg-amber-50 hover:border-amber-500 rounded-lg transition-colors cursor-pointer"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            {fromPhotoSummary && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.result.photoMatchedNotice}</span>
              </p>
            )}
          </div>
        </div>

        {/* Medicine Identification Facts */}
        <div className="bg-white/95 rounded-b-2xl divide-y divide-slate-200/80">
          <div className="px-5 py-5 sm:px-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            <div>
              <dt className="text-xs font-medium text-slate-500 mb-1">
                {t.result.medicineNameLabel}
              </dt>
              <dd className="text-base sm:text-lg font-bold text-slate-900">
                {result.medicineName}
              </dd>
              {result.matchType !== 'exact_brand' &&
                result.knownBrands &&
                result.knownBrands.length > 0 && (
                  <p className="text-xs text-slate-500 mt-0.5">
                    {result.knownBrands.slice(0, 4).join(' · ')}
                  </p>
                )}
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500 mb-1 flex items-center">
                <span>{t.result.dosageFormLabel}</span>
                <InfoTooltip
                  term={t.result.tooltips.dosageForm.term}
                  explanation={t.result.tooltips.dosageForm.explanation}
                  triggerLabel={t.result.tooltips.dosageForm.triggerLabel}
                />
              </dt>
              <dd className="text-base font-semibold text-slate-800">
                {localizedDosageForm}
              </dd>
            </div>

            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-slate-500 mb-1 flex items-center">
                <span>{t.result.activeIngredientsLabel}</span>
                <InfoTooltip
                  term={t.result.tooltips.activeIngredient.term}
                  explanation={t.result.tooltips.activeIngredient.explanation}
                  triggerLabel={t.result.tooltips.activeIngredient.triggerLabel}
                />
              </dt>
              <dd className="text-base text-slate-900 font-medium">
                {result.activeIngredients.length > 0 ? (
                  <div className="space-y-1.5">
                    <p>
                      {result.activeIngredients
                        .map((ing) =>
                          ing.strength ? `${ing.name} (${ing.strength})` : ing.name
                        )
                        .join(' + ')}
                    </p>
                    {result.matchedAnnexureDIngredients.length > 0 && (
                      <p className="text-sm font-semibold text-emerald-800">
                        {t.result.combinationMatchPrefix}{' '}
                        {result.matchedAnnexureDIngredients.join(', ')}
                      </p>
                    )}
                  </div>
                ) : (
                  <span
                    className={
                      themeColor === 'red'
                        ? 'text-red-900 font-semibold'
                        : 'text-amber-900 font-semibold'
                    }
                  >
                    {t.result.notSpecified}
                  </span>
                )}
              </dd>
            </div>
          </div>

          {/* Clear Disposal Instructions */}
          <div className="px-5 py-5 sm:px-7">
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mb-3.5">
              {t.result.disposalInstructionsTitle}
            </h3>
            <ol className="space-y-3">
              {theme.instructions.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-800">
                  <span
                    className={`w-6 h-6 rounded-full ${theme.bulletBg} text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums`}
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Important Precautions */}
          <div className="px-5 py-5 sm:px-7 bg-slate-50/70">
            <h3 className="font-display text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
              <ShieldAlert className="w-4 h-4 text-slate-700 shrink-0" aria-hidden="true" />
              <span>{t.result.precautionsTitle}</span>
            </h3>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700">
              {theme.precautions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="text-slate-400 font-bold mt-0.5" aria-hidden="true">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Complete CDSCO Annexure A/B/C/D Classification & Authorised Method */}
          <div
            data-testid="result-cdsco-annexure-method"
            className="px-5 py-5 sm:px-7 bg-white space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
              <h3 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-teal-800 shrink-0" aria-hidden="true" />
                <span>{t.result.annexureMethodSection.heading}</span>
              </h3>
              <span className="text-xs font-semibold text-teal-900">
                {annexureMethod.annexureBadge[language]}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              <div>
                <div className="text-xs font-medium text-slate-500 mb-1">
                  {t.result.annexureMethodSection.categoryLabel}
                </div>
                <p className="font-semibold text-slate-900">
                  {annexureMethod.categoryTitle[language]}
                </p>
                <div className="text-xs font-medium text-slate-500 mt-3 mb-1">
                  {t.result.annexureMethodSection.patientRuleLabel}
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {annexureMethod.patientAction[language]}
                </p>
              </div>

              <div>
                <div className="text-xs font-medium text-slate-500 mb-1 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                  <span>{t.result.annexureMethodSection.facilityMethodLabel}</span>
                </div>
                <p className="font-semibold text-slate-900">
                  {annexureMethod.authorizedMethodTitle[language]}
                </p>
                <p className="mt-1 text-slate-700 leading-relaxed">
                  {annexureMethod.authorizedMethodSteps[language]}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {t.result.annexureMethodSection.whyMattersLabel}:{' '}
                  <span className="text-slate-700">
                    {annexureMethod.environmentalReason[language]}
                  </span>
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-500 pt-1">
              {t.result.annexureMethodSection.facilityNote}
            </p>
          </div>

          {/* Expandable "Why is this recommended?" */}
          <div className="px-5 py-4 sm:px-7">
            <button
              type="button"
              onClick={() => setWhyExpanded((prev) => !prev)}
              aria-expanded={whyExpanded}
              className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base text-teal-900 hover:text-teal-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 rounded-lg"
            >
              <span>{t.result.whyRecommendedTitle}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                  whyExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {whyExpanded && (
              <div className="mt-3 pt-3 border-t border-slate-100 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>{theme.whyText}</p>
                {matchedDetails.length > 0 && (
                  <ul className="space-y-2 text-sm text-slate-700">
                    {matchedDetails.map((detail) => (
                      <li key={detail.id}>
                        <span className="font-semibold text-slate-900">
                          {detail.canonicalName}:{' '}
                        </span>
                        <span>{detail.patientNote[language]}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Source & Verification Metadata (unboxed clean footer row) */}
          <div className="px-5 py-4 sm:px-7 bg-slate-50 rounded-b-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm text-slate-600">
            <div className="space-y-1">
              <div>
                <span className="font-semibold text-slate-700">
                  {t.result.sourceLabel}:{' '}
                </span>
                <span>{result.source}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center">
                  <span>
                    {t.result.verificationStatusLabel}:{' '}
                    <strong className="font-semibold text-slate-700">
                      {result.category === 'requires_verification'
                        ? t.result.unverifiedStatusText
                        : t.result.verifiedStatusText}
                    </strong>
                  </span>
                  <InfoTooltip
                    term={t.result.tooltips.verificationStatus.term}
                    explanation={t.result.tooltips.verificationStatus.explanation}
                    triggerLabel={t.result.tooltips.verificationStatus.triggerLabel}
                  />
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {t.result.lastVerifiedLabel}: {result.lastVerified}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
              <a
                href="#collection-locator"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-semibold text-teal-900 bg-teal-50 border border-teal-200 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.result.findCollectionCentreButton}</span>
              </a>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.result.searchAnother}</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};
