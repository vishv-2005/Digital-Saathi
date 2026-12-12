export function stripHtml(html = '') {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseRssFeed(xmlText = '') {
  const items = [];
  const itemMatches = String(xmlText).match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];

  const extractTag = (block, tag) => {
    const cdataRegex = new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`, 'i');
    const cdataMatch = block.match(cdataRegex);
    if (cdataMatch) return stripHtml(cdataMatch[1]);
    const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
    const match = block.match(regex);
    return match ? stripHtml(match[1]) : '';
  };

  for (const block of itemMatches) {
    const title = extractTag(block, 'title');
    let link = extractTag(block, 'link');
    if (!link) {
      const hrefMatch = block.match(/<link[^>]+href=["']([^"']+)["']/i);
      if (hrefMatch) link = hrefMatch[1];
    }
    const pubDate = extractTag(block, 'pubDate') || extractTag(block, 'published') || extractTag(block, 'updated');
    const description = extractTag(block, 'description') || extractTag(block, 'summary') || extractTag(block, 'content');
    const guid = extractTag(block, 'guid') || extractTag(block, 'id') || link;

    if (title && (link || description)) {
      let publishedAt = null;
      if (pubDate) {
        const parsedDate = new Date(pubDate);
        if (!Number.isNaN(parsedDate.getTime())) {
          publishedAt = parsedDate.toISOString();
        }
      }
      items.push({
        external_id: guid,
        title,
        source_url: link,
        published_at: publishedAt,
        retrieved_at: new Date().toISOString(),
        raw_text: description || title,
      });
    }
  }
  return items;
}

export function extractTextFromPdfBuffer(buffer) {
  if (!buffer) return { text: '', pageCount: 0 };
  const raw = Buffer.isBuffer(buffer) ? buffer.toString('latin1') : String(buffer);

  // Extract parenthesized PDF text literals inside Tj/TJ operators
  const textRuns = [];
  const tjMatches = raw.match(/\(([^()\\]{2,200})\)\s*Tj/g) || [];
  for (const m of tjMatches) {
    const inner = m.replace(/\)\s*Tj$/, '').replace(/^\(/, '');
    textRuns.push(inner);
  }

  const pageMatches = raw.match(/\/Type\s*\/Page\b/g) || [];
  const pageCount = Math.max(1, pageMatches.length);
  const extracted = textRuns.join(' ').replace(/\s+/g, ' ').trim();

  return {
    text: extracted,
    pageCount,
  };
}

export function chunkDocumentText(text = '', { chunkSize = 420, overlap = 60, pageNumber = 1 } = {}) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];

  const words = clean.split(' ');
  if (words.length <= 75) {
    return [
      {
        chunk_index: 0,
        page_number: pageNumber,
        chunk_text: clean,
        token_estimate: Math.ceil(words.length * 1.3),
      },
    ];
  }

  const chunks = [];
  let start = 0;
  let chunkIdx = 0;
  const approxWordsPerChunk = Math.max(40, Math.floor(chunkSize / 5));
  const approxOverlapWords = Math.max(10, Math.floor(overlap / 5));

  while (start < words.length) {
    const end = Math.min(words.length, start + approxWordsPerChunk);
    const slice = words.slice(start, end).join(' ');
    chunks.push({
      chunk_index: chunkIdx++,
      page_number: pageNumber,
      chunk_text: slice,
      token_estimate: Math.ceil((end - start) * 1.3),
    });
    if (end >= words.length) break;
    start = Math.max(start + 1, end - approxOverlapWords);
  }

  return chunks;
}

export function classifyDocument({ sourceType, title = '', text = '' }) {
  const combined = `${title} ${text}`.toLowerCase();
  let category = 'safety';
  if (/upi|payment|qr|bank|otp|pin|refund/.test(combined)) category = 'payments';
  else if (/smartphone|app|permission|wi-fi|wifi|android|ios/.test(combined)) category = 'smartphone';
  else if (/browser|website|search|url|link|https|download/.test(combined)) category = 'internet';
  else if (/email|chat|message|whatsapp|sms/.test(combined)) category = 'communication';
  else if (/social|footprint|profile|cyberbully|privacy/.test(combined)) category = 'social';
  else if (/game|gaming|coins|gems|skins/.test(combined)) category = 'gaming';
  else if (/ai|deepfake|artificial intelligence|chatbot/.test(combined)) category = 'ai';

  const docType =
    sourceType === 'official_advisory'
      ? 'official_advisory'
      : sourceType === 'educational_article'
      ? 'educational_article'
      : 'news_report';

  return { category_id: category, doc_type: docType };
}
