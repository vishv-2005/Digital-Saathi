import { env } from '../config/env.js';

export class EmbeddingError extends Error {
  constructor(message, { provider, model, statusCode = null, cause = null } = {}) {
    super(message);
    this.name = 'EmbeddingError';
    this.provider = provider;
    this.model = model;
    this.statusCode = statusCode;
    if (cause) this.cause = cause;
  }
}

function normalizeVector(vec) {
  let norm = 0;
  for (let i = 0; i < vec.length; i++) norm += vec[i] * vec[i];
  const mag = Math.sqrt(norm) || 1;
  return vec.map((v) => Number((v / mag).toFixed(6)));
}

const EMB_STOP_WORDS = new Set([
  'what', 'is', 'the', 'of', 'a', 'an', 'in', 'on', 'to', 'for', 'and', 'or', 'how', 'do', 'i',
  'can', 'are', 'my', 'your', 'with', 'that', 'this', 'it', 'be', 'from', 'by', 'at', 'as', 'about', 'tell',
  'make', 'made', 'create', 'give', 'take', 'get', 'got', 'have', 'has', 'had', 'use', 'used', 'using',
  'want', 'need', 'like', 'know', 'please', 'someone', 'something', 'anything', 'thing', 'things', 'way', 'ways',
  'good', 'best', 'will', 'would', 'could', 'should', 'when', 'where', 'why', 'who', 'which', 'me', 'you',
  'क्या', 'है', 'हैं', 'और', 'के', 'का', 'की', 'को', 'में', 'से', 'पर', 'कैसे', 'मुझे', 'बारे', 'बताएं', 'बताओ', 'करें', 'यह', 'वह', 'ये', 'बनाएं', 'बनाना',
  'શું', 'છે', 'અને', 'ના', 'ની', 'નો', 'ને', 'માં', 'થી', 'પર', 'કેવી', 'રીતે', 'મને', 'વિશે', 'કહો', 'કરો', 'માટે', 'આ', 'તે', 'બનાવવું',
]);

export function generateLocalMultilingualEmbedding(text = '', dimensions = env.embeddingDimensions) {
  const vec = new Array(dimensions).fill(0);
  const clean = String(text || '').toLowerCase().trim();
  if (!clean) return vec;

  // Token + character trigram hashing works across Latin (EN), Devanagari (HI), and Gujarati (GU)
  const tokens = clean
    .split(/[\s,.;:!?()[\]{}"'\/\\|]+/)
    .filter((t) => t.length >= 2 && !EMB_STOP_WORDS.has(t));
  for (const tok of tokens) {
    let h = 2166136261;
    for (let i = 0; i < tok.length; i++) {
      h ^= tok.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const idx = Math.abs(h) % dimensions;
    vec[idx] += 2.0;

    for (let i = 0; i <= tok.length - 3; i++) {
      const tri = tok.slice(i, i + 3);
      let th = 2166136261;
      for (let j = 0; j < tri.length; j++) {
        th ^= tri.charCodeAt(j);
        th = Math.imul(th, 16777619);
      }
      vec[Math.abs(th) % dimensions] += 0.6;
    }
  }

  return normalizeVector(vec);
}

const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);

async function fetchWithRetry(url, options, { provider, model, maxRetries = 2 }) {
  let lastError = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(12000),
      });
      if (res.ok) return res;

      const bodyText = await res.text().catch(() => '');
      if (!RETRYABLE_STATUS.has(res.status) || attempt === maxRetries) {
        throw new EmbeddingError(
          `Embedding API error (${provider}/${model}): HTTP ${res.status} - ${bodyText.slice(0, 300)}`,
          { provider, model, statusCode: res.status }
        );
      }
      lastError = new EmbeddingError(
        `Transient embedding API error (${provider}/${model}): HTTP ${res.status}`,
        { provider, model, statusCode: res.status }
      );
    } catch (err) {
      if (err instanceof EmbeddingError && !RETRYABLE_STATUS.has(err.statusCode)) {
        throw err;
      }
      lastError = err;
      if (attempt === maxRetries) {
        throw err instanceof EmbeddingError
          ? err
          : new EmbeddingError(
              `Embedding request failed (${provider}/${model}): ${err.message}`,
              { provider, model, cause: err }
            );
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
  }
  throw lastError;
}

export async function generateEmbedding(
  text,
  {
    provider = env.embeddingProvider,
    model = env.embeddingModel,
    dimensions = env.embeddingDimensions,
    apiKey = env.embeddingApiKey,
    taskType = 'RETRIEVAL_DOCUMENT',
  } = {}
) {
  const cleanText = String(text || '').trim().slice(0, 4000);
  if (!cleanText) {
    throw new EmbeddingError('Cannot generate embedding for empty text.', { provider, model });
  }

  if (provider === 'gemini') {
    if (!apiKey) {
      throw new EmbeddingError(
        'EMBEDDING_PROVIDER is set to "gemini" but EMBEDDING_API_KEY / AI_API_KEY is missing.',
        { provider, model }
      );
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:embedContent?key=${encodeURIComponent(apiKey)}`;
    const payload = {
      content: { parts: [{ text: cleanText }] },
      outputDimensionality: dimensions,
    };
    if (taskType) {
      payload.taskType = taskType;
    }

    const res = await fetchWithRetry(
      url,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      { provider, model }
    );

    const data = await res.json();
    const values = data?.embedding?.values;
    if (!Array.isArray(values) || values.length === 0) {
      throw new EmbeddingError(
        `Gemini embedding response missing embedding.values for model ${model}.`,
        { provider, model }
      );
    }
    if (values.length !== dimensions) {
      throw new EmbeddingError(
        `Embedding dimension mismatch from ${model}: expected ${dimensions}, got ${values.length}. Refusing to pad or truncate.`,
        { provider, model }
      );
    }

    return {
      provider: 'gemini',
      model,
      isSemantic: true,
      dimensions: values.length,
      embedding: normalizeVector(values),
    };
  }

  if (provider === 'openai') {
    if (!apiKey) {
      throw new EmbeddingError(
        'EMBEDDING_PROVIDER is set to "openai" but EMBEDDING_API_KEY / AI_API_KEY is missing.',
        { provider, model }
      );
    }
    const targetModel = model || 'text-embedding-3-small';
    const res = await fetchWithRetry(
      'https://api.openai.com/v1/embeddings',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: targetModel,
          input: cleanText,
          dimensions,
        }),
      },
      { provider, model: targetModel }
    );

    const data = await res.json();
    const values = data?.data?.[0]?.embedding;
    if (!Array.isArray(values) || values.length === 0) {
      throw new EmbeddingError(
        `OpenAI embedding response missing data[0].embedding for model ${targetModel}.`,
        { provider, model: targetModel }
      );
    }
    if (values.length !== dimensions) {
      throw new EmbeddingError(
        `Embedding dimension mismatch from ${targetModel}: expected ${dimensions}, got ${values.length}.`,
        { provider, model: targetModel }
      );
    }

    return {
      provider: 'openai',
      model: targetModel,
      isSemantic: true,
      dimensions: values.length,
      embedding: normalizeVector(values),
    };
  }

  if (provider === 'local') {
    return {
      provider: 'local',
      model: 'local-multilingual-hash-v1',
      isSemantic: false,
      dimensions,
      embedding: generateLocalMultilingualEmbedding(cleanText, dimensions),
    };
  }

  throw new EmbeddingError(
    `Unsupported EMBEDDING_PROVIDER "${provider}". Expected "gemini", "openai", or "local".`,
    { provider, model }
  );
}

export function cosineSimilarity(a = [], b = []) {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  const denom = Math.sqrt(na) * Math.sqrt(nb);
  return denom ? dot / denom : 0;
}
