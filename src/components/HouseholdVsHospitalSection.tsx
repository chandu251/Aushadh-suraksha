import React from 'react';
import { Building2, Home } from 'lucide-react';
import { TranslationBundle } from '../data/translations';

interface HouseholdVsHospitalSectionProps {
  t: TranslationBundle;
}

export const HouseholdVsHospitalSection: React.FC<
  HouseholdVsHospitalSectionProps
> = ({ t }) => {
  return (
    <section
      id="safety-section"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12"
    >
      <div className="max-w-2xl mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-2">
          {t.safetySection.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {t.safetySection.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Household / Patient Disposal */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
              <Home className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              {t.safetySection.householdTitle}
            </h3>
          </div>
          <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            {t.safetySection.householdPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-teal-700 font-bold mt-0.5" aria-hidden="true">
                  •
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hospital Biomedical Waste Separation */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              {t.safetySection.hospitalTitle}
            </h3>
          </div>
          <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            {t.safetySection.hospitalPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-slate-500 font-bold mt-0.5" aria-hidden="true">
                  •
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
