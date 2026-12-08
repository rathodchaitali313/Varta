import { useState } from 'react';
import Header from '@/components/Header';
import Intro from '@/components/Intro';
import NoticeInput from '@/components/NoticeInput';
import LanguageSelector from '@/components/LanguageSelector';
import ExplainButton from '@/components/ExplainButton';
import ResetButton from '@/components/ResetButton';
import ValidationMessage from '@/components/ValidationMessage';
import ResultCard from '@/components/ResultCard';
import HowItWorks from '@/components/HowItWorks';
import { requestExplanation } from '@/services/explainService';
import { isExplainSuccess } from '@/types/explain';
import type { RequestStatus, ExplainResult } from '@/types/explain';

const MAX_LENGTH = 5000;

export default function NoticeAssistantPage() {
  const [notice, setNotice] = useState('');
  const [language, setLanguage] = useState('en');
  const [validationError, setValidationError] = useState('');
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [result, setResult] = useState<ExplainResult | null>(null);

  const isBusy = status === 'loading';

  const handleExplain = async () => {
    if (isBusy) return; // prevent duplicate requests while one is in flight
    setValidationError('');

    if (!notice.trim()) {
      setValidationError(
        'Please paste a public notice first. You can also try the sample notice to see how it works.'
      );
      return;
    }
    if (notice.length > MAX_LENGTH) {
      setValidationError(
        'This notice is too long. Please shorten it before requesting an explanation.'
      );
      return;
    }

    setStatus('loading');
    setResult(null);
    const response = await requestExplanation({ noticeText: notice, languageCode: language });

    if (isExplainSuccess(response)) {
      setResult(response);
      setStatus('success');
    } else {
      setResult(response);
      setStatus('error');
    }
  };

  const handleReset = () => {
    setNotice('');
    setLanguage('en');
    setValidationError('');
    setStatus('idle');
    setResult(null);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-[760px] flex-1 px-4 pb-14 sm:px-6">
        <div className="py-8 sm:py-10">
          <Intro />
        </div>

        <section aria-label="Notice assistant" className="card p-5 sm:p-7">
          <NoticeInput value={notice} onChange={setNotice} disabled={isBusy} />
          <div className="mt-5">
            <LanguageSelector value={language} onChange={setLanguage} disabled={isBusy} />
          </div>
          <div className="mt-5">
            <ValidationMessage message={validationError} />
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ExplainButton onClick={handleExplain} disabled={isBusy} />
            <ResetButton onClick={handleReset} disabled={isBusy} />
          </div>
        </section>

        <div className="mt-5">
          <ResultCard
            status={status}
            result={result}
            onDismiss={() => {
              setResult(null);
              setStatus('idle');
            }}
          />
        </div>

        <div className="py-10">
          <HowItWorks />
        </div>
      </main>

      <footer className="border-t border-line py-5">
        <p className="text-center text-xs text-ink-faint">Varta — Public Notice Assistant</p>
      </footer>
    </div>
  );
}
