import { useState } from 'react';
import { ClipboardPaste } from 'lucide-react';

const SAMPLE_NOTICE =
  'Students are hereby informed that the examination form submission deadline is 15 December. Late submissions will not be accepted.';

const MAX_LENGTH = 5000;

interface NoticeInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function NoticeInput({ value, onChange, disabled = false }: NoticeInputProps) {
  const [showCopied, setShowCopied] = useState(false);

  const handleSample = () => {
    onChange(SAMPLE_NOTICE);
    setShowCopied(true);
    window.setTimeout(() => setShowCopied(false), 2000);
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor="notice-input" className="text-sm font-medium text-ink">
          Your notice
        </label>
        <button
          type="button"
          onClick={handleSample}
          disabled={disabled}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-medium text-brand transition-colors hover:bg-brand-light disabled:opacity-50"
        >
          <ClipboardPaste className="h-3.5 w-3.5" aria-hidden="true" />
          {showCopied ? 'Sample added' : 'Try a sample'}
        </button>
      </div>
      <textarea
        id="notice-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        maxLength={MAX_LENGTH}
        rows={9}
        placeholder="Paste your public notice here..."
        className="w-full resize-y rounded-lg border border-line bg-white px-4 py-3.5 text-[15px] leading-relaxed text-ink placeholder:text-ink-faint field-focus disabled:bg-surface/60"
      />
      <div className="mt-1.5 flex items-center justify-between">
        <p className="text-xs text-ink-faint">Sample Notice — For Preview Only</p>
        <p
          className={`text-xs tabular-nums ${
            value.length >= MAX_LENGTH ? 'font-medium text-red-600' : 'text-ink-faint'
          }`}
        >
          {value.length.toLocaleString()} / {MAX_LENGTH.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
