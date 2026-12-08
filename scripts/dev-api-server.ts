/**
 * Local development server for the /api/explain-notice endpoint.
 *
 * On Vercel, `api/explain-notice.ts` runs as a serverless function. Vite's dev
 * server cannot run that file directly, so `npm run dev` starts this small
 * Node server alongside Vite and the Vite proxy forwards /api/explain-notice
 * to it. Both call the shared core in `api/explain-notice.ts`.
 */
import { createServer } from 'node:http';
import { explainNotice } from '../api/explain-notice';

const PORT = Number(process.env.PORT ?? 3001);

createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed.' }));
    return;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(chunk as Buffer);
  }
  let body: Record<string, unknown> = {};
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (typeof parsed === 'object' && parsed !== null) body = parsed;
  } catch {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Invalid request format.' }));
    return;
  }

  const result = await explainNotice({
    apiKey: process.env.GEMINI_API_KEY,
    noticeText: body.noticeText,
    languageCode: body.languageCode,
  });

  res.statusCode = result.status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(result.body));
}).listen(PORT, () => {
  console.log(`API dev server listening on http://localhost:${PORT}`);
});
