import type { VercelRequest, VercelResponse } from '@vercel/node';

const GEMINI_MODEL = 'gemini-flash-latest';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const MAX_NOTICE_LENGTH = 5000;
const ALLOWED_LANGUAGES = ['en', 'hi', 'mr'] as const;
type AllowedLanguage = (typeof ALLOWED_LANGUAGES)[number];

const LANGUAGE_NAMES: Record<AllowedLanguage, string> = {
  en: 'English',
  hi: 'Hindi (Devanagari script)',
  mr: 'Marathi (Devanagari script)',
};

interface GeminiPart {
  text?: unknown;
}

interface GeminiCandidate {
  content?: {
    parts?: GeminiPart[];
  };
}

interface GeminiApiResponse {
  candidates?: GeminiCandidate[];
}

export interface ExplainCoreRequest {
  apiKey: string | undefined;
  noticeText: unknown;
  languageCode: unknown;
}

export interface ExplainCoreResponse {
  status: number;
  body: { explanation?: string; error?: string };
}

/**
 * Core validation + Gemini call, shared by the Vercel serverless function
 * (production) and the local dev server in `scripts/dev-api-server.ts`.
 */
export async function explainNotice(request: ExplainCoreRequest): Promise<ExplainCoreResponse> {
  const { apiKey, noticeText: rawNotice, languageCode } = request;

  if (!apiKey) {
    return {
      status: 500,
      body: {
        error:
          'The AI service is not configured yet. Please set the GEMINI_API_KEY environment variable and try again.',
      },
    };
  }
  if (typeof rawNotice !== 'string' || typeof languageCode !== 'string') {
    return { status: 400, body: { error: 'Invalid request format.' } };
  }

  const noticeText = rawNotice.trim();
  if (!noticeText) {
    return {
      status: 400,
      body: { error: 'Please paste a notice before requesting an explanation.' },
    };
  }
  if (noticeText.length > MAX_NOTICE_LENGTH) {
    return {
      status: 400,
      body: {
        error: 'This notice is too long. Please shorten it before requesting an explanation.',
      },
    };
  }
  if (!ALLOWED_LANGUAGES.includes(languageCode as AllowedLanguage)) {
    return { status: 400, body: { error: 'Selected language is not supported.' } };
  }

  const languageName = LANGUAGE_NAMES[languageCode as AllowedLanguage];

  const prompt = [
    `You are Varta, a careful public-notice explainer. A user has pasted a public notice below.`,
    `Explain it in simple, everyday ${languageName} for someone unfamiliar with formal or legal language.`,
    '',
    'Rules:',
    '- Preserve every important date, deadline, amount, name, and instruction exactly as stated.',
    '- Explain difficult or formal wording in plain terms.',
    '- Do not add any information that is not present in the notice.',
    '- Do not change the meaning of the notice.',
    '- If information is missing or unclear, clearly say so instead of guessing.',
    `- Write the entire explanation in ${languageName}, including dates and common terms where a natural equivalent exists.`,
    '- Use short paragraphs or simple bullet points so the explanation is easy to read.',
    '',
    'Public notice:',
    noticeText,
  ].join('\n');

  try {
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: 'You explain official public notices in simple language without changing or inventing information.',
            },
          ],
        },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 2048,
        },
      }),
    });

    const data = (await response.json()) as GeminiApiResponse;

    if (!response.ok) {
      console.error('Gemini API error, status:', response.status);
      return {
        status: 502,
        body: { error: 'The AI service could not be reached. Please wait a moment and try again.' },
      };
    }

    const explanation = data.candidates?.[0]?.content?.parts
      ?.map((part) => (typeof part.text === 'string' ? part.text : ''))
      .join('')
      .trim();

    if (!explanation) {
      return {
        status: 502,
        body: { error: 'The AI returned an empty explanation. Please try again in a moment.' },
      };
    }

    return { status: 200, body: { explanation } };
  } catch {
    console.error('Unexpected error calling Gemini API');
    return {
      status: 502,
      body: { error: 'The AI service could not be reached. Please wait a moment and try again.' },
    };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  let parsedBody: unknown;
  try {
    parsedBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    res.status(400).json({ error: 'Invalid request format.' });
    return;
  }

  const body =
    typeof parsedBody === 'object' && parsedBody !== null
      ? (parsedBody as Record<string, unknown>)
      : {};

  const result = await explainNotice({
    apiKey: process.env.GEMINI_API_KEY,
    noticeText: body.noticeText,
    languageCode: body.languageCode,
  });

  res.status(result.status).json(result.body);
}
