// AI whiteboard for the final exam page (docs/board.html).
// Streams plain-text board commands (one per line) that the page draws while they arrive.
//
// Environment variables (Netlify → Site configuration → Environment variables, scope: Functions):
//   One provider key:
//     ANTHROPIC_API_KEY            Claude (recommended); model: BOARD_MODEL or claude-sonnet-5-5
//     CLODEX_API_KEY               Clodex, OpenAI-compatible; model: BOARD_MODEL or CLODEX_TUTOR_MODEL
//                                  CLODEX_REASONING (low by default: first line in ~3 s instead of ~15 s; none / medium / high also work)
//     OPENAI_API_KEY               OpenAI; model: BOARD_MODEL or gpt-4.1-mini
//     GROQ_API_KEY                 Groq (has a free tier), OpenAI-compatible; model: BOARD_MODEL or llama-3.3-70b-versatile
//   TUTOR_ACCESS_CODE              code students type on the page (same one as the problem board)
//   BOARD_ALLOWED_ORIGINS          optional, comma-separated; default https://abdurasul99.github.io
import { timingSafeEqual } from 'node:crypto';
import { CH, SYS, LANG } from '../../docs/final-course.mjs';

const origins = () => (process.env.BOARD_ALLOWED_ORIGINS || 'https://abdurasul99.github.io')
  .split(',').map(s => s.trim()).filter(Boolean);

function cors(request) {
  const origin = request.headers.get('origin');
  const h = { 'Cache-Control': 'no-store', Vary: 'Origin' };
  if (origin && origins().includes(origin)) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    h['Access-Control-Allow-Headers'] = 'Content-Type';
  }
  return h;
}
const json = (request, body, status) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(request), 'Content-Type': 'application/json' } });

function codeOk(given, expected) {
  if (typeof given !== 'string' || given.length > 160) return false;
  const a = Buffer.from(given), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function provider() {
  const e = process.env;
  if (e.ANTHROPIC_API_KEY?.trim()) return { kind: 'anthropic', key: e.ANTHROPIC_API_KEY.trim(), model: e.BOARD_MODEL || 'claude-sonnet-5-5' };
  if (e.CLODEX_API_KEY?.trim()) return { kind: 'openai', url: 'https://clodex.xyz/v1/chat/completions', key: e.CLODEX_API_KEY.trim(), model: e.BOARD_MODEL || e.CLODEX_TUTOR_MODEL, extra: { reasoning_effort: e.CLODEX_REASONING || 'low' } };
  if (e.OPENAI_API_KEY?.trim()) return { kind: 'openai', url: 'https://api.openai.com/v1/chat/completions', key: e.OPENAI_API_KEY.trim(), model: e.BOARD_MODEL || 'gpt-4.1-mini' };
  if (e.GROQ_API_KEY?.trim()) return { kind: 'openai', url: 'https://api.groq.com/openai/v1/chat/completions', key: e.GROQ_API_KEY.trim(), model: e.BOARD_MODEL || 'llama-3.3-70b-versatile' };
  return null;
}

function taskPrompt(chapter, lang) {
  const ch = CH.find(c => c.n === chapter) || CH[0];
  return `Write ONE new numeric exam problem for chapter ${ch.n} (${ch.en}) of a corporate finance course taught from Berk & DeMarzo, Corporate Finance (worked examples for chapters 7–8 also from Ross, Fundamentals of Corporate Finance 12e, ch. 9–10). Topics: ${ch.secs.map(s => s[2]).join(', ')}. Course examples for the style and difficulty: ${ch.ex.join(' ')} Difficulty: a university final. Compute the answer carefully and check it twice. Write the problem and solution in ${LANG[lang]} with English terms in parentheses. Return only JSON, no code fences: {"problem": string, "answer": number (percentages as percent numbers, e.g. 7.5), "unit": "$" | "%" | "times" | "days" | "years", "tolerance": number (absolute), "solution": string (short, step by step, with numbers)}.`;
}

const EMPTY = { ru: 'ИИ не вернул ответ. Нажми «Объяснить» ещё раз.', en: 'The AI returned no answer. Press Explain again.', uz: 'AI javob qaytarmadi. Yana bir marta bosing.', ko: 'AI가 답하지 않았습니다. 다시 눌러 주세요.' };

// Calls the provider with streaming on and returns a ReadableStream of plain text.
// Models that think first (reasoning) spend tokens before the answer, so OpenAI-compatible calls get extra room.
async function upstream(p, system, messages, maxTokens, signal, lang = 'en') {
  const anthropic = p.kind === 'anthropic';
  if (!anthropic) maxTokens += 12000;
  const res = await fetch(anthropic ? 'https://api.anthropic.com/v1/messages' : p.url, {
    method: 'POST',
    headers: anthropic
      ? { 'x-api-key': p.key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' }
      : { Authorization: 'Bearer ' + p.key, 'Content-Type': 'application/json' },
    body: JSON.stringify(anthropic
      ? { model: p.model, max_tokens: maxTokens, system, messages, stream: true }
      : { model: p.model, max_tokens: maxTokens, messages: [{ role: 'system', content: system }, ...messages], stream: true, ...(p.extra || {}) }),
    redirect: 'error',
    signal,
  });
  if (!res.ok || !res.body) {
    const err = new Error('upstream ' + res.status);
    err.status = res.status;
    throw err;
  }
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  let buf = '';
  let sent = false;
  return new ReadableStream({
    async pull(controller) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          if (!sent) controller.enqueue(enc.encode('SAY|' + (EMPTY[lang] || EMPTY.en) + '\n'));
          controller.close();
          return;
        }
        buf += dec.decode(value, { stream: true });
        let out = '';
        let i;
        while ((i = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, i).trim();
          buf = buf.slice(i + 1);
          if (!line.startsWith('data:')) continue;
          const data = line.slice(5).trim();
          if (data === '[DONE]') continue;
          try {
            const ev = JSON.parse(data);
            const piece = anthropic
              ? (ev.type === 'content_block_delta' && ev.delta?.type === 'text_delta' ? ev.delta.text : '')
              : (ev.choices?.[0]?.delta?.content || '');
            if (piece) out += piece;
          } catch { /* keep-alive or partial event */ }
        }
        if (out) { sent = true; controller.enqueue(enc.encode(out)); return; }
      }
    },
    cancel() { reader.cancel().catch(() => {}); },
  });
}

export default async function board(request) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(request) });
  if (request.method !== 'POST') return json(request, { error: 'method' }, 405);

  const p = provider();
  const accessCode = process.env.TUTOR_ACCESS_CODE;
  if (!p || !p.model || !accessCode) return json(request, { error: 'unconfigured' }, 503);

  let input;
  try {
    const raw = await request.text();
    if (raw.length > 40000) return json(request, { error: 'size' }, 413);
    input = JSON.parse(raw);
  } catch {
    return json(request, { error: 'invalid_json' }, 400);
  }
  const { mode, question, chapter, language, depth, history, code } = input || {};
  if (!Object.hasOwn(LANG, language)) return json(request, { error: 'invalid_fields' }, 400);
  if (!codeOk(code, accessCode)) return json(request, { error: 'access_code' }, 401);

  let system, messages, maxTokens;
  if (mode === 'task') {
    system = 'You write exam problems for a corporate finance course. Output only the requested JSON.';
    messages = [{ role: 'user', content: taskPrompt(Number(chapter), language) }];
    maxTokens = 1500;
  } else {
    if (typeof question !== 'string' || !question.trim() || question.length > 6000) return json(request, { error: 'invalid_fields' }, 400);
    const past = (Array.isArray(history) ? history : [])
      .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-4).map(m => ({ role: m.role, content: m.content.slice(0, 6000) }));
    if (past.length && past[0].role !== 'user') past.shift();
    while (past.length && past[past.length - 1].role !== 'assistant') past.pop();
    system = SYS(language);
    messages = [...past, { role: 'user', content: 'STUDENT QUESTION:\n' + question }];
    maxTokens = depth === 'complex' ? 8000 : depth === 'quick' ? 2500 : 4500;
  }

  try {
    const body = await upstream(p, system, messages, maxTokens, AbortSignal.timeout(280000), language);
    return new Response(body, { status: 200, headers: { ...cors(request), 'Content-Type': 'text/plain; charset=utf-8' } });
  } catch (e) {
    return json(request, { error: e.status === 429 ? 'rate_limited' : 'upstream' }, 502);
  }
}
