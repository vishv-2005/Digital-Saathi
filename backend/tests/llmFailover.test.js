import test from 'node:test';
import assert from 'node:assert/strict';
import { generateGroundedAnswer, translateChatMessages } from '../src/services/llm.service.js';

const sampleContexts = [
  {
    title: 'Steps to Report a Cyber Scam or Online Fraud (Helpline 1930)',
    docType: 'educational_article',
    sourceUrl: 'https://cybercrime.gov.in/',
    chunkText: 'Call 1930 and report at cybercrime.gov.in immediately.',
  },
];

function withEnv(vars, fn) {
  const backup = {};
  for (const [k, v] of Object.entries(vars)) {
    backup[k] = process.env[k];
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      for (const [k, v] of Object.entries(backup)) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
      }
    });
}

test('Failover chain: Gemini 1 -> Gemini 2 -> Gemini 3 -> OpenRouter -> Local RAG Demo', async () => {
  const originalFetch = globalThis.fetch;

  try {
    await withEnv(
      {
        LLM_PROVIDER: 'auto',
        AI_API_KEY: 'gem-key-1',
        GEMINI_API_KEY_2: 'gem-key-2',
        GEMINI_API_KEY_3: 'gem-key-3',
        AI_MODEL: 'gemini-3.5-flash-lite',
        OPENROUTER_API_KEY: 'sk-or-v1-test-key',
        OPENROUTER_MODEL: 'openrouter/free',
      },
      async () => {
        // Case 1: Key 1 fails (429), Key 2 fails (401), Key 3 succeeds
        const called = [];
        globalThis.fetch = async (url, init) => {
          called.push({ url, auth: init?.headers?.Authorization });
          if (url.includes('gem-key-1')) {
            return new Response(JSON.stringify({ error: 'rate limit' }), { status: 429 });
          }
          if (url.includes('gem-key-2')) {
            return new Response(JSON.stringify({ error: 'invalid' }), { status: 401 });
          }
          if (url.includes('gem-key-3')) {
            return new Response(
              JSON.stringify({ candidates: [{ content: { parts: [{ text: 'Reply from Gemini key 3 [Source 1]' }] } }] }),
              { status: 200 }
            );
          }
          throw new Error('Unexpected fetch call');
        };

        const resKey3 = await generateGroundedAnswer({
          question: 'steps to report a scam',
          language: 'en',
          contexts: sampleContexts,
        });
        assert.equal(resKey3.provider, 'gemini');
        assert.equal(resKey3.keySlot, 3);
        assert.equal(resKey3.text, 'Reply from Gemini key 3 [Source 1]');
        assert.equal(called.length, 3);

        // Case 2: All 3 Gemini keys fail -> OpenRouter succeeds
        const orCalled = [];
        globalThis.fetch = async (url, init) => {
          orCalled.push({ url, auth: init?.headers?.Authorization });
          if (url.includes('generativelanguage.googleapis.com')) {
            return new Response(JSON.stringify({ error: 'quota' }), { status: 429 });
          }
          if (url.includes('openrouter.ai')) {
            return new Response(
              JSON.stringify({
                model: 'openrouter/free',
                choices: [{ message: { content: 'Reply from OpenRouter [Source 1]' } }],
              }),
              { status: 200 }
            );
          }
          throw new Error('Unexpected fetch call');
        };

        const resOpenRouter = await generateGroundedAnswer({
          question: 'steps to report a scam',
          language: 'en',
          contexts: sampleContexts,
        });
        assert.equal(resOpenRouter.provider, 'openrouter');
        assert.equal(resOpenRouter.text, 'Reply from OpenRouter [Source 1]');
        assert.equal(orCalled.length, 4);

        // Case 3: All 3 Gemini keys + OpenRouter fail -> falls back cleanly to local RAG demo
        globalThis.fetch = async () => new Response('Server down', { status: 503 });

        const resFallback = await generateGroundedAnswer({
          question: 'steps to report a scam',
          language: 'en',
          contexts: sampleContexts,
          intentInfo: { intent: 'scam_reporting' },
        });
        assert.equal(resFallback.provider, 'grounded-rag-demo');
        assert.ok(resFallback.text.includes('1930'));
        assert.ok(resFallback.text.includes('cybercrime.gov.in'));
      }
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('translateChatMessages translates conversation items cleanly via failover chain', async () => {
  const originalFetch = globalThis.fetch;
  try {
    await withEnv(
      {
        LLM_PROVIDER: 'auto',
        AI_API_KEY: 'gem-key-1',
        GEMINI_API_KEY_2: undefined,
        GEMINI_API_KEY_3: undefined,
        OPENROUTER_API_KEY: 'sk-or-v1-test',
      },
      async () => {
        globalThis.fetch = async (url) => {
          if (url.includes('generativelanguage.googleapis.com')) {
            return new Response('rate limit', { status: 429 });
          }
          if (url.includes('openrouter.ai')) {
            return new Response(
              JSON.stringify({
                model: 'openrouter/free',
                choices: [
                  {
                    message: {
                      content:
                        '```json\n[{"id":"u-1","text":"कमजोर पासवर्ड कैसे बनता है"},{"id":"a-1","text":"छोटे पासवर्ड कमजोर होते हैं [Source 1]."}]\n```',
                    },
                  },
                ],
              }),
              { status: 200 }
            );
          }
          throw new Error('Unexpected fetch');
        };

        const out = await translateChatMessages({
          items: [
            { id: 'u-1', text: 'how to make weak password' },
            { id: 'a-1', text: 'Short passwords are weak [Source 1].' },
          ],
          targetLanguage: 'hi',
        });

        assert.equal(out.translated, true);
        assert.equal(out.provider, 'openrouter');
        assert.equal(out.translations.length, 2);
        assert.equal(out.translations[0].text, 'कमजोर पासवर्ड कैसे बनता है');
      }
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});
