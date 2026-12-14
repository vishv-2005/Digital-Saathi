/**
 * Small in-memory hand-off so the assistant can open the checker with the
 * text the user just spoke. Nothing is written to storage or a URL.
 */
let pending = null;

export function setCheckerPrefill(value) {
  if (!value || typeof value !== 'object') {
    pending = null;
    return;
  }
  const type = value.type === 'link' ? 'link' : 'message';
  const text = String(value.text || '').slice(0, 4000);
  pending = text.trim() ? { type, text } : null;
}

export function consumeCheckerPrefill() {
  const current = pending;
  pending = null;
  return current;
}
