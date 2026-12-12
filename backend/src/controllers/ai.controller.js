import { generateEducationalResponse } from '../services/ai.service.js';

export async function postAiChat(req, res, next) {
  try {
    const { message, language = 'en' } = req.body;
    const response = await generateEducationalResponse({ message, language });
    res.json(response);
  } catch (err) {
    next(err);
  }
}
