import { isDbConfigured, query } from '../config/db.js';

export async function getProgress(req, res, next) {
  try {
    const { learnerKey } = req.params;
    if (!isDbConfigured()) {
      return res.json({ mode: 'demo', learnerKey, progress: null });
    }
    const result = await query(
      `SELECT learner_key, completed_lessons, completed_articles, bookmarked_articles,
              games_completed, completed_missions, stars, updated_at
       FROM learning_progress
       WHERE learner_key = $1`,
      [learnerKey]
    );
    return res.json({ mode: 'postgres', progress: result.rows[0] || null });
  } catch (err) {
    next(err);
  }
}

export async function saveProgress(req, res, next) {
  try {
    const { learnerKey } = req.params;
    const {
      completedLessons = [],
      completedArticles = [],
      bookmarkedArticles = [],
      gamesCompleted = [],
      completedMissions = [],
      stars = 0,
    } = req.body;

    if (!isDbConfigured()) {
      return res.json({ mode: 'demo', saved: true, learnerKey });
    }

    await query(
      `INSERT INTO learning_progress
        (learner_key, completed_lessons, completed_articles, bookmarked_articles, games_completed, completed_missions, stars, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
       ON CONFLICT (learner_key) DO UPDATE SET
         completed_lessons = $2,
         completed_articles = $3,
         bookmarked_articles = $4,
         games_completed = $5,
         completed_missions = $6,
         stars = $7,
         updated_at = NOW()`,
      [
        learnerKey,
        JSON.stringify(completedLessons),
        JSON.stringify(completedArticles),
        JSON.stringify(bookmarkedArticles),
        JSON.stringify(gamesCompleted),
        JSON.stringify(completedMissions),
        Number(stars) || 0,
      ]
    );
    return res.json({ mode: 'postgres', saved: true, learnerKey });
  } catch (err) {
    next(err);
  }
}

export async function getAchievements(req, res, next) {
  try {
    if (!isDbConfigured()) {
      return res.json({
        mode: 'demo',
        achievements: [
          { id: 'first-lesson', title: 'First Step Explorer' },
          { id: 'safety-scholar', title: 'Safety Scholar' },
          { id: 'cyber-hero', title: 'Cyber Hero' },
          { id: 'game-explorer', title: 'Game Explorer' },
          { id: 'scam-detective', title: 'Scam Detective' },
          { id: 'quiz-champion', title: 'Quiz Champion' },
          { id: 'article-reader', title: 'Article Explorer' },
          { id: 'adventure-graduate', title: 'Safety Adventure Graduate' },
        ],
      });
    }
    const result = await query(`SELECT id, title_en, title_hi, title_gu, criteria FROM achievements`);
    return res.json({ mode: 'postgres', achievements: result.rows });
  } catch (err) {
    next(err);
  }
}
