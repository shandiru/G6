// Handles single-admin authentication, lockout enforcement, httpOnly cookies, and password changes.
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { AUTH_COOKIE } from '../middleware/auth.js';
import { changePasswordSchema, loginSchema } from '../middleware/validate.js';
import { Admin } from '../models/Admin.js';

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;

function cookieOptions(env) {
  return {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'strict' : 'lax',
    path: '/',
    maxAge: 60 * 60 * 1000,
  };
}

export function createAuthController(env) {
  return {
    async login(req, res, next) {
      try {
        const { email, password } = loginSchema.parse(req.body);
        const normalizedEmail = email.trim().toLowerCase();

        const admin = await Admin.findOne({ email: normalizedEmail });
        if (!admin) {
          return res.status(401).json({ message: 'Invalid email or password.' });
        }

        if (admin.lockUntil && admin.lockUntil > new Date()) {
          const minutesLeft = Math.ceil((admin.lockUntil.getTime() - Date.now()) / 60000);
          return res.status(429).json({
            message: `Account temporarily locked after repeated failed attempts. Try again in ${minutesLeft} minute(s).`,
          });
        }

        const passwordMatches = await bcrypt.compare(password, admin.passwordHash);
        if (!passwordMatches) {
          admin.failedLoginAttempts += 1;
          if (admin.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
            admin.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
            admin.failedLoginAttempts = 0;
          }
          await admin.save();
          return res.status(401).json({ message: 'Invalid email or password.' });
        }

        admin.failedLoginAttempts = 0;
        admin.lockUntil = null;
        await admin.save();

        const token = jwt.sign(
          { sub: admin._id.toString(), tokenVersion: admin.tokenVersion },
          env.jwtSecret,
          { algorithm: 'HS256', expiresIn: '1h' }
        );

        res.cookie(AUTH_COOKIE, token, cookieOptions(env));
        res.json({ admin: { email: admin.email } });
      } catch (err) {
        next(err);
      }
    },

    async logout(_req, res) {
      res.clearCookie(AUTH_COOKIE, {
        httpOnly: true,
        secure: env.isProd,
        sameSite: env.isProd ? 'strict' : 'lax',
        path: '/',
      });
      res.json({ message: 'Signed out' });
    },

    async me(req, res) {
      res.json({ admin: { email: req.admin.email } });
    },

    async changePassword(req, res, next) {
      try {
        const { currentPassword, newPassword } = changePasswordSchema.parse(req.body);
        const admin = await Admin.findById(req.admin._id);
        if (!admin) {
          return res.status(401).json({ message: 'Admin account not found' });
        }

        const matches = await bcrypt.compare(currentPassword, admin.passwordHash);
        if (!matches) {
          return res.status(400).json({ message: 'Current password is incorrect.' });
        }

        admin.passwordHash = await bcrypt.hash(newPassword, 12);
        admin.tokenVersion += 1;
        await admin.save();

        res.clearCookie(AUTH_COOKIE, {
          httpOnly: true,
          secure: env.isProd,
          sameSite: env.isProd ? 'strict' : 'lax',
          path: '/',
        });

        res.json({ message: 'Password updated. All active sessions have been signed out.' });
      } catch (err) {
        next(err);
      }
    },
  };
}
