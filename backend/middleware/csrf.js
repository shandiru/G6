// Provides double-submit cookie and Origin-verified CSRF protection without deprecated csurf.
import crypto from 'crypto';

const CSRF_COOKIE = 'g6_csrf';
const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

export function issueCsrfToken(env) {
  return (req, res) => {
    const token = crypto.randomBytes(32).toString('hex');
    res.cookie(CSRF_COOKIE, token, {
      httpOnly: false,
      secure: env.isProd,
      sameSite: env.isProd ? 'strict' : 'lax',
      path: '/',
      maxAge: 2 * 60 * 60 * 1000,
    });
    res.json({ csrfToken: token });
  };
}

export function verifyCsrf(env) {
  return (req, res, next) => {
    if (SAFE_METHODS.has(req.method)) {
      return next();
    }

    const origin = req.get('origin');
    if (origin && origin !== env.clientUrl) {
      return res.status(403).json({ message: 'Forbidden origin' });
    }

    const cookieToken = req.cookies?.[CSRF_COOKIE];
    const headerToken = req.get('x-csrf-token');

    if (!cookieToken || !headerToken || cookieToken.length !== headerToken.length) {
      return res.status(403).json({ message: 'Invalid or missing CSRF token' });
    }

    const valid = crypto.timingSafeEqual(
      Buffer.from(cookieToken, 'utf8'),
      Buffer.from(headerToken, 'utf8')
    );

    if (!valid) {
      return res.status(403).json({ message: 'CSRF token mismatch' });
    }

    next();
  };
}
