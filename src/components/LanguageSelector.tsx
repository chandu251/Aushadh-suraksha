import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../types/medicine';

interface LanguageSelectorProps {
  language: Language;
  onChange: (lang: Language) => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string; ariaLabel: string }[] = [
  { code: 'en', label: 'English', ariaLabel: 'Switch language to English' },
  { code: 'te', label: 'తెలుగు', ariaLabel: 'భాషను తెలుగులోకి మార్చండి (Switch language to Telugu)' },
  { code: 'hi', label: 'हिन्दी', ariaLabel: 'भाषा हिन्दी में बदलें (Switch language to Hindi)' },
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  language,
  onChange,
}) => {
  return (
    <div
      role="group"
      aria-label="Language selection"
      className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl"
    >
      <span className="pl-2.5 pr-1 text-slate-500 flex items-center" aria-hidden="true">
        <Globe className="w-4 h-4" />
      </span>
      {LANGUAGE_OPTIONS.map((opt) => {
        const isActive = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => onChange(opt.code)}
            aria-pressed={isActive}
            aria-label={opt.ariaLabel}
            className={`min-h-[40px] px-3.5 py-1.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              isActive
                ? 'bg-teal-800 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
