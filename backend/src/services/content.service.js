import { isDbConfigured, query } from '../config/db.js';

export async function listArticles({ category, language = 'en' }) {
  if (!isDbConfigured()) {
    return { mode: 'demo', items: [] };
  }
  const params = [language];
  let sql = `
    SELECT a.id, a.category_id, a.reading_minutes, a.illustration_variant, a.related_lesson_id, t.payload
    FROM articles a
    LEFT JOIN translations t
      ON t.entity_type = 'article' AND t.entity_id = a.id AND t.language_code = $1
    WHERE a.is_published = TRUE
  `;
  if (category && category !== 'all') {
    params.push(category);
    sql += ` AND a.category_id = $2`;
  }
  sql += ` ORDER BY a.created_at DESC`;
  const result = await query(sql, params);
  return { mode: 'postgres', items: result.rows };
}

export async function listLessons({ language = 'en' }) {
  if (!isDbConfigured()) {
    return { mode: 'demo', items: [] };
  }
  const result = await query(
    `SELECT l.id, l.lesson_number, l.icon, t.payload
     FROM lessons l
     LEFT JOIN translations t
       ON t.entity_type = 'lesson' AND t.entity_id = l.id::text AND t.language_code = $1
     WHERE l.is_published = TRUE
     ORDER BY l.lesson_number ASC`,
    [language]
  );
  return { mode: 'postgres', items: result.rows };
}

export async function listQuizzes({ lessonId, language = 'en', difficulty }) {
  if (!isDbConfigured()) {
    return { mode: 'demo', items: [] };
  }
  const params = [language];
  let sql = `
    SELECT id, lesson_id, difficulty, question_text, options, correct_index, explanation
    FROM quiz_questions
    WHERE language_code = $1
  `;
  if (lessonId) {
    params.push(Number(lessonId));
    sql += ` AND lesson_id = $${params.length}`;
  }
  if (difficulty && difficulty !== 'all') {
    params.push(difficulty);
    sql += ` AND difficulty = $${params.length}`;
  }
  const result = await query(sql, params);
  return { mode: 'postgres', items: result.rows };
}
