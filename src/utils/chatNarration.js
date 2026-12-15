// Preserve the visible wording, but keep Markdown and citation numbers out of speech.
export function chatNarration(text) {
  return text
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/gi, '$1')
    .replace(/\[(?:source\s*)?\d+\]/gi, '')
    .replace(/^\s*(?:#{1,6}|[-*+>])\s+/gm, '')
    .replace(/[*_`]/g, '')
    .replace(/https?:\/\/cybercrime\.gov\.in\/?/gi, 'cybercrime.gov.in')
    .replace(/\s+/g, ' ')
    .trim();
}

export function replyLanguage(text, fallback) {
  const gu = text.match(/[\u0a80-\u0aff]/gu)?.length || 0;
  const hi = text.match(/[\u0900-\u0963]/gu)?.length || 0;
  if (gu || hi) return gu > hi ? 'gu' : 'hi';
  return /[a-z]{3}/i.test(text) ? 'en' : fallback;
}
