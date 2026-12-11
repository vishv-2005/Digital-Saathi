import { listArticles, listLessons, listQuizzes } from '../services/content.service.js';
import { isDbConfigured, query } from '../config/db.js';

export async function getArticles(req, res, next) {
  try {
    const data = await listArticles({
      category: req.query.category,
      language: req.query.lang || 'en',
    });
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function getLessons(req, res, next) {
  try {
    const data = await listLessons({ language: req.query.lang || 'en' });
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function getQuizzes(req, res, next) {
  try {
    const data = await listQuizzes({
      lessonId: req.query.lessonId,
      language: req.query.lang || 'en',
      difficulty: req.query.difficulty,
    });
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function createAdminArticle(req, res, next) {
  try {
    const { id, categoryId, readingMinutes = 4, illustrationVariant = 'internet', translations } = req.body;
    if (!isDbConfigured()) {
      return res.status(200).json({
        mode: 'demo',
        message: 'Database not configured; article validated in demo mode.',
        article: { id, categoryId, readingMinutes },
      });
    }

    await query(
      `INSERT INTO articles (id, category_id, reading_minutes, illustration_variant)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (id) DO UPDATE SET category_id = $2, reading_minutes = $3, illustration_variant = $4`,
      [id, categoryId, readingMinutes, illustrationVariant]
    );

    if (translations && typeof translations === 'object') {
      for (const lang of ['en', 'hi', 'gu']) {
        if (translations[lang]) {
          await query(
            `INSERT INTO translations (entity_type, entity_id, language_code, payload)
             VALUES ('article', $1, $2, $3)
             ON CONFLICT (entity_type, entity_id, language_code) DO UPDATE SET payload = $3`,
            [id, lang, JSON.stringify(translations[lang])]
          );
        }
      }
    }

    return res.status(201).json({ mode: 'postgres', id, saved: true });
  } catch (err) {
    next(err);
  }
}
