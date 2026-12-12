import { env } from '../config/env.js';

const PLACEHOLDER_KEYS = new Set(['change-this-admin-key', 'change-this-reviewer-key']);

function isUsableKey(key) {
  if (!key) return false;
  if (env.nodeEnv === 'production' && PLACEHOLDER_KEYS.has(key)) return false;
  return true;
}

export function requireRole(allowedRoles = ['admin']) {
  return (req, res, next) => {
    const provided = req.headers['x-admin-key'];
    let role = null;

    if (isUsableKey(env.adminApiKey) && provided === env.adminApiKey) {
      role = 'admin';
    } else if (isUsableKey(env.reviewerApiKey) && provided === env.reviewerApiKey) {
      role = 'reviewer';
    }

    if (!role || !allowedRoles.includes(role)) {
      return res.status(403).json({
        error: 'Forbidden: valid administrative or reviewer credentials required.',
      });
    }

    req.userRole = role;
    req.reviewerId = req.headers['x-reviewer-id'] || `${role}-user`;
    return next();
  };
}

export const requireAdmin = requireRole(['admin']);
export const requireReviewerOrAdmin = requireRole(['admin', 'reviewer']);
