import { AlertCircle, FileText, Sparkles, X } from 'lucide-react';
import { isExplainSuccess } from '@/types/explain';
import type { ExplainResult } from '@/types/explain';

interface ResultCardProps {
  status: 'idle' | 'loading' | 'success' | 'error';
  result: ExplainResult | null;
  onDismiss: () => void;
}

function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="relative mb-4 h-10 w-10">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-line border-t-brand" />
        <Sparkles
          className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-brand"
          aria-hidden="true"
        />
      </div>
      <p className="text-sm font-medium text-ink">Explaining your notice…</p>
      <p className="mt-1 text-[13px] text-ink-muted">This usually takes a few seconds.</p>
    </div>
  );
}

export default function ResultCard({ status, result, onDismiss }: ResultCardProps) {
  if (status === 'idle' || !result) {
    return (
      <section
        aria-label="Explanation result"
        className="card flex min-h-[14rem] flex-col items-center justify-center px-6 py-12 text-center"
      >
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-surface">
          <FileText className="h-5 w-5 text-ink-faint" aria-hidden="true" />
        </div>
        <h3 className="text-sm font-medium text-ink">Your explanation will appear here</h3>
        <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-ink-muted">
          Paste a notice, choose your language, and press "Explain notice".
        </p>
      </section>
    );
  }

  if (status === 'loading') {
    return (
      <section aria-label="Explanation loading" aria-busy="true" className="card">
        <LoadingState />
      </section>
    );
  }

  if (!isExplainSuccess(result)) {
    return (
      <section
        aria-live="polite"
        aria-label="Explanation error"
        className="card animate-fade-up overflow-hidden border border-red-200"
      >
        <div className="flex items-center gap-2 border-b border-red-100 bg-red-50 px-5 py-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-red-700">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            Something went wrong
          </span>
          <button
            type="button"
            onClick={onDismiss}
            className="ml-auto rounded-md p-1 text-red-300 transition-colors hover:bg-white hover:text-red-600"
            aria-label="Dismiss error"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="flex items-start gap-3 px-5 py-4">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-red-700">{result.error}</p>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-live="polite"
      aria-label="Explanation result"
      className="card animate-fade-up overflow-hidden"
    >
      <div className="flex items-center gap-2 border-b border-line bg-brand-light px-5 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          Explanation
        </span>
        <button
          type="button"
          onClick={onDismiss}
          className="ml-auto rounded-md p-1 text-ink-faint transition-colors hover:bg-white hover:text-ink"
          aria-label="Dismiss explanation"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="px-5 py-4">
        <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-ink">
          {result.explanation}
        </p>
      </div>
    </section>
  );
}
