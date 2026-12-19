export const API_BASE = import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api');

async function requestJson(path, options = {}) {
  const { timeoutMs = 5000, ...fetchOptions } = options;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...fetchOptions,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(fetchOptions.headers || {}),
      },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || `HTTP ${res.status}`);
    }
    return data;
  } finally {
    clearTimeout(timeout);
  }
}

export async function askAiAssistant({ message, language, sessionKey }) {
  try {
    const data = await requestJson('/ai/chat', {
      method: 'POST',
      timeoutMs: 15000,
      body: JSON.stringify({ message, language, sessionKey }),
    });
    const speechUrl = data.speechId ? `${API_BASE}/ai/speech/${encodeURIComponent(data.speechId)}` : undefined;
    return { ...data, speechUrl, isBackendConnected: true };
  } catch (err) {
    return { isBackendConnected: false, fallback: true, error: err.message };
  }
}

export async function translateChatHistory({ items, targetLanguage }) {
  try {
    const data = await requestJson('/ai/translate', {
      method: 'POST',
      timeoutMs: 15000,
      body: JSON.stringify({ items, targetLanguage }),
    });
    const translations = (data.translations || []).map((t) => ({
      ...t,
      speechUrl: t.speechId ? `${API_BASE}/ai/speech/${encodeURIComponent(t.speechId)}` : undefined,
    }));
    return { ...data, translations };
  } catch (err) {
    return { translated: false, translations: [], error: err.message };
  }
}

export async function searchKnowledge({ q, lang = 'en', category = 'all' }) {
  return requestJson(
    `/knowledge/search?q=${encodeURIComponent(q)}&lang=${encodeURIComponent(lang)}&category=${encodeURIComponent(category)}`
  );
}

export async function getKnowledgeSources() {
  return requestJson('/knowledge/sources');
}

export async function getDocumentDetails(documentId) {
  return requestJson(`/knowledge/documents/${encodeURIComponent(documentId)}`);
}

export async function checkBackendHealth() {
  try {
    const data = await requestJson('/health');
    return Boolean(data?.ok);
  } catch {
    return false;
  }
}

function adminHeaders(adminKey) {
  return { 'x-admin-key': adminKey };
}

export async function adminGetIngestionStatus(adminKey) {
  return requestJson('/admin/ingestion/status', { headers: adminHeaders(adminKey) });
}

export async function adminRunIngestion(adminKey, source = 'all') {
  return requestJson('/admin/ingestion/run', {
    method: 'POST',
    timeoutMs: 15000,
    headers: adminHeaders(adminKey),
    body: JSON.stringify({ source }),
  });
}

export async function adminListDocuments(adminKey, status = 'all') {
  return requestJson(`/admin/documents?status=${encodeURIComponent(status)}`, {
    headers: adminHeaders(adminKey),
  });
}

export async function adminApproveDocument(adminKey, id, notes = '') {
  return requestJson(`/admin/documents/${encodeURIComponent(id)}/approve`, {
    method: 'POST',
    headers: adminHeaders(adminKey),
    body: JSON.stringify({ notes }),
  });
}

export async function adminRejectDocument(adminKey, id, notes = '') {
  return requestJson(`/admin/documents/${encodeURIComponent(id)}/reject`, {
    method: 'POST',
    headers: adminHeaders(adminKey),
    body: JSON.stringify({ notes }),
  });
}

export async function adminReindexDocument(adminKey, id) {
  return requestJson(`/admin/documents/${encodeURIComponent(id)}/reindex`, {
    method: 'POST',
    headers: adminHeaders(adminKey),
  });
}

export async function adminListCategories(adminKey) {
  return requestJson('/admin/categories', { headers: adminHeaders(adminKey) });
}
