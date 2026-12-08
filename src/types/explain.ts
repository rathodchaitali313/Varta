export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

export interface ExplainRequest {
  noticeText: string;
  languageCode: string;
}

export interface ExplainSuccess {
  explanation: string;
}

export interface ExplainFailure {
  error: string;
}

export type ExplainResult = ExplainSuccess | ExplainFailure;

export type ExplainFn = (request: ExplainRequest) => Promise<ExplainResult>;

export function isExplainSuccess(result: ExplainResult): result is ExplainSuccess {
  return 'explanation' in result;
}
