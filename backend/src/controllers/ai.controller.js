import { offerSpeech } from '../services/replySpeech.js';
import { generateEducationalResponse } from '../services/ai.service.js';

export async function postAiChat(req, res, next) {
  try {
    const { message, language = 'en' } = req.body;
    const response = await generateEducationalResponse({ message, language });
    res.json({ ...response, speechId: offerSpeech(response, language) });
  } catch (err) {
    next(err);
  }
}
