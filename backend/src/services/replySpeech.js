import { randomUUID } from 'node:crypto';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chatNarration, replyLanguage } from '../../../src/utils/chatNarration.js';

const renderer = fileURLToPath(new URL('../../../scripts/narration/speak_reply.py', import.meta.url));
const replies = new Map();
let running = 0;

// Only text returned by the assistant can be rendered. Never accept speech text from a URL.
export function offerSpeech(response, language) {
  if (!process.env.TTS_MODELS || !['live', 'demo'].includes(response.mode)) return;
  const text = chatNarration(response.reply);
  if (!text || text.length > 1800) return;
  const id = randomUUID();
  const lang = replyLanguage(text, language);
  if (!['en', 'hi', 'gu'].includes(lang)) return;
  if (replies.size >= 100) replies.delete(replies.keys().next().value);
  replies.set(id, { text, lang });
  setTimeout(() => replies.delete(id), 10 * 60 * 1000).unref();
  return id;
}

function render({ text, lang }) {
  return new Promise((resolve, reject) => {
    const python = process.env.TTS_PYTHON || 'python3';
    const child = execFile(python, ['-B', renderer, process.env.TTS_MODELS, lang], {
      timeout: 30000, maxBuffer: 3 * 1024 * 1024, encoding: 'buffer',
      env: { ...process.env, OPENBLAS_NUM_THREADS: '1' },
    }, (error, data) => error || !data.length ? reject(error || new Error('Empty speech')) : resolve(data));
    child.stdin.on('error', reject);
    child.stdin.end(text);
  });
}

export async function playReply(req, res) {
  const entry = replies.get(req.params.id);
  if (!entry) return res.sendStatus(404);
  if (!entry.audio) {
    if (running >= 2) return res.sendStatus(503);
    running++;
    entry.audio = render(entry).finally(() => { running--; });
  }
  try {
    const audio = await entry.audio;
    res.set({ 'Cache-Control': 'private, no-store', 'Cross-Origin-Resource-Policy': 'cross-origin' });
    res.type('audio/mpeg').send(audio);
  } catch {
    entry.audio = null;
    res.sendStatus(503);
  }
}
