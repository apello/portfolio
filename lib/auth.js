import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';

const sessionName = 'portfolio_session';

export function config() {
  const { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GITHUB_OWNER, GITHUB_REPOSITORY, SESSION_SECRET, SITE_URL } = process.env;
  if (!GITHUB_CLIENT_ID || !GITHUB_CLIENT_SECRET || !GITHUB_OWNER || !GITHUB_REPOSITORY || !SESSION_SECRET || !SITE_URL) {
    throw new Error('Publishing is not configured. Set the required environment variables described in README.md.');
  }
  if (SESSION_SECRET.length < 32) throw new Error('SESSION_SECRET must be at least 32 characters.');
  const origin = new URL(SITE_URL);
  if (origin.origin !== SITE_URL || (origin.protocol !== 'https:' && origin.hostname !== 'localhost')) {
    throw new Error('SITE_URL must be an HTTPS origin without a trailing slash (or localhost for development).');
  }
  if (!/^[\w.-]+\/[\w.-]+$/.test(GITHUB_REPOSITORY)) throw new Error('GITHUB_REPOSITORY must be owner/name.');
  return { clientId: GITHUB_CLIENT_ID, clientSecret: GITHUB_CLIENT_SECRET, owner: GITHUB_OWNER, repo: GITHUB_REPOSITORY, branch: process.env.GITHUB_BRANCH || 'main', origin: origin.origin, secret: SESSION_SECRET };
}

function key(secret) { return createHash('sha256').update(secret).digest(); }
export function seal(value, secret) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key(secret), iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), 'utf8'), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64url');
}
function unseal(value, secret) {
  const data = Buffer.from(value, 'base64url');
  if (data.length < 29) throw new Error('Invalid session.');
  const decipher = createDecipheriv('aes-256-gcm', key(secret), data.subarray(0, 12));
  decipher.setAuthTag(data.subarray(12, 28));
  return JSON.parse(Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]).toString('utf8'));
}
export function cookieOptions(maxAge) {
  return { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge };
}
export async function session() {
  const value = (await cookies()).get(sessionName)?.value;
  if (!value) return null;
  const { secret, owner } = config();
  try {
    const data = unseal(value, secret);
    if (typeof data.token !== 'string' || data.login?.toLowerCase() !== owner.toLowerCase() || data.expires <= Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}
export { sessionName };
