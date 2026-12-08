import type { ExplainFn, ExplainRequest, ExplainResult } from '@/types/explain';

/**
 * "Explain Notice" AI action trigger.
 *
 * Calls the Vercel serverless endpoint in `api/explain-notice.ts`, which keeps
 * the GEMINI_API_KEY server-side and returns the real AI-generated
 * explanation. No fake or sample AI text is produced here.
 */
export const requestExplanation: ExplainFn = async (request: ExplainRequest): Promise<ExplainResult> => {
  let response: Response;
  try {
    response = await fetch('/api/explain-notice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
  } catch {
    return {
      error: 'Could not reach the server. Please check your internet connection and try again.',
    };
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    // Fall through with an empty body and report a generic error below.
  }

  const message =
    typeof data === 'object' && data !== null && typeof (data as { error?: unknown }).error === 'string'
      ? (data as { error: string }).error
      : 'Something went wrong while preparing the explanation. Please try again.';

  if (!response.ok) {
    return { error: message };
  }

  const explanation =
    typeof data === 'object' &&
    data !== null &&
    typeof (data as { explanation?: unknown }).explanation === 'string'
      ? (data as { explanation: string }).explanation
      : '';

  if (!explanation) {
    return { error: 'The explanation came back empty. Please try again.' };
  }

  return { explanation };
};

export type { ExplainFn, ExplainRequest, ExplainResult };
