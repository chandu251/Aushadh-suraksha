import React, { useState } from 'react';
import { ChevronDown, ExternalLink, FileText } from 'lucide-react';
import { CDSCO_GUIDANCE_REFERENCE } from '../data/annexureD';
import { TranslationBundle } from '../data/translations';

interface OfficialGuidanceSectionProps {
  t: TranslationBundle;
}

export const OfficialGuidanceSection: React.FC<OfficialGuidanceSectionProps> = ({
  t,
}) => {
  const [showSummary, setShowSummary] = useState(false);

  return (
    <section
      id="official-guidance"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 border-t border-slate-200"
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2">
              <FileText className="w-5 h-5 text-teal-800 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                {t.officialGuidance.title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              {t.officialGuidance.description}
            </p>
            <div className="text-sm text-slate-800">
              <span className="font-semibold text-slate-600">
                {t.officialGuidance.referenceLabel}:{' '}
              </span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {t.officialGuidance.referenceValue}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href={CDSCO_GUIDANCE_REFERENCE.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-teal-800 hover:bg-teal-900 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <span>{t.officialGuidance.openDocumentButton}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setShowSummary((prev) => !prev)}
              aria-expanded={showSummary}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <span>
                {showSummary
                  ? t.officialGuidance.hideSummaryButton
                  : t.officialGuidance.summaryButton}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  showSummary ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {showSummary && (
          <div className="mt-6 pt-5 border-t border-slate-200">
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
              {t.officialGuidance.summaryPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-teal-700 font-bold mt-0.5" aria-hidden="true">
                    •
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
