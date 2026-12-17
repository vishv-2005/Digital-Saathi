import { offerSpeech } from '../services/replySpeech.js';
import { generateEducationalResponse } from '../services/ai.service.js';
import { translateChatMessages } from '../services/llm.service.js';

export async function postAiChat(req, res, next) {
  try {
    const { message, language = 'en' } = req.body;
    const response = await generateEducationalResponse({ message, language });
    res.json({ ...response, speechId: offerSpeech(response, language) });
  } catch (err) {
    next(err);
  }
}

export async function postAiTranslate(req, res, next) {
  try {
    const { items = [], targetLanguage = 'en' } = req.body;
    const result = await translateChatMessages({ items, targetLanguage });
    const withSpeech = result.translations.map((t) => {
      const orig = items.find((i) => String(i?.id) === t.id);
      const speechId =
        orig?.role === 'assistant'
          ? offerSpeech({ mode: 'live', reply: t.text }, targetLanguage)
          : undefined;
      return { ...t, speechId };
    });
    res.json({ ...result, translations: withSpeech });
  } catch (err) {
    next(err);
  }
}
