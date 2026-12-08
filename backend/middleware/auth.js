// Verifies the short-lived httpOnly JWT cookie and confirms the session tokenVersion matches the database.
import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';

export const AUTH_COOKIE = 'g6_admin_token';

export function requireAuth(env) {
  return async (req, res, next) => {
    try {
      const token = req.cookies?.[AUTH_COOKIE];
      if (!token) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      const decoded = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
      const admin = await Admin.findById(decoded.sub).select('email tokenVersion');
      if (!admin || admin.tokenVersion !== decoded.tokenVersion) {
        return res.status(401).json({ message: 'Session expired. Please sign in again.' });
      }

      req.admin = admin;
      next();
    } catch {
      return res.status(401).json({ message: 'Invalid or expired session' });
    }
  };
}
