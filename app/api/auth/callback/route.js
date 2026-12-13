import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { config, cookieOptions, seal, sessionName } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  try {
    const { clientId, clientSecret, origin, owner, secret } = config();
    const state = searchParams.get('state') || '';
    const expected = request.cookies.get('portfolio_oauth_state')?.value || '';
    if (!state || !expected || Buffer.byteLength(state) !== Buffer.byteLength(expected) || !timingSafeEqual(Buffer.from(state), Buffer.from(expected))) throw new Error('Invalid OAuth state.');
    const code = searchParams.get('code');
    if (!code) throw new Error('GitHub authorization was not completed.');
    const exchange = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code, redirect_uri: `${origin}/api/auth/callback` }),
      cache: 'no-store',
    });
    const tokenData = await exchange.json();
    if (!exchange.ok || !tokenData.access_token) throw new Error('GitHub token exchange failed.');
    const userResponse = await fetch('https://api.github.com/user', { headers: { Authorization: `Bearer ${tokenData.access_token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-publisher' }, cache: 'no-store' });
    if (!userResponse.ok) throw new Error('Could not verify GitHub account.');
    const user = await userResponse.json();
    if (typeof user.login !== 'string' || user.login.toLowerCase() !== owner.toLowerCase()) throw new Error('GitHub account is not authorized to publish.');
    const response = NextResponse.redirect(`${origin}/admin`);
    response.cookies.set(sessionName, seal({ token: tokenData.access_token, login: user.login, expires: Date.now() + 8 * 60 * 60 * 1000 }, secret), cookieOptions(8 * 60 * 60));
    response.cookies.delete('portfolio_oauth_state');
    return response;
  } catch (error) {
    console.error('GitHub sign-in failed:', error);
    const response = NextResponse.redirect(new URL('/admin?error=signin', request.url));
    response.cookies.delete('portfolio_oauth_state');
    return response;
  }
}
