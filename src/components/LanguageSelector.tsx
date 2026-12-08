import { ChevronDown, Globe } from 'lucide-react';
import { LANGUAGES } from '@/config/languages';

interface LanguageSelectorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function LanguageSelector({ value, onChange, disabled = false }: LanguageSelectorProps) {
  return (
    <div>
      <label
        htmlFor="language-select"
        className="mb-2 block text-sm font-medium text-ink"
      >
        Explanation language
      </label>
      <div className="relative">
        <Globe
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
          aria-hidden="true"
        />
        <select
          id="language-select"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          className="w-full appearance-none rounded-lg border border-line bg-white py-2.5 pl-10 pr-10 text-[15px] font-medium text-ink field-focus disabled:bg-surface/60"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label} ({lang.nativeLabel})
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
