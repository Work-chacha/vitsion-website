import crypto from 'crypto';

const TOKEN_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours

function getSecret() {
  const secret = process.env.ADMIN_SECRET || process.env.MONGODB_URI;
  if (!secret) {
    throw new Error('ADMIN_SECRET or MONGODB_URI environment variable must be set.');
  }
  return secret;
}

/**
 * Signs a short-lived HMAC token for admin contact management.
 */
export function signToken(username) {
  const payload = Buffer.from(
    JSON.stringify({ username, exp: Date.now() + TOKEN_TTL_MS })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

/**
 * Verifies an admin bearer token and returns the decoded payload, or null if invalid.
 */
export function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded.exp || Date.now() > decoded.exp) return null;
    return decoded;
  } catch {
    return null;
  }
}

/**
 * Extracts bearer token from request headers.
 */
export function extractToken(req) {
  const authHeader = req.headers?.authorization || req.headers?.Authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const customHeader = req.headers?.['x-admin-token'];
  return typeof customHeader === 'string' ? customHeader.trim() : null;
}

/**
 * Parses request body safely for Vercel serverless functions.
 */
export function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}
