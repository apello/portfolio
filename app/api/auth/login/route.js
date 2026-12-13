import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { config, cookieOptions } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export async function GET() {
  try {
    const { clientId, origin } = config();
    const state = randomBytes(32).toString('base64url');
    const url = new URL('https://github.com/login/oauth/authorize');
    url.search = new URLSearchParams({ client_id: clientId, redirect_uri: `${origin}/api/auth/callback`, scope: 'public_repo', state }).toString();
    const response = NextResponse.redirect(url);
    response.cookies.set('portfolio_oauth_state', state, cookieOptions(600));
    return response;
  } catch (error) {
    console.error('GitHub login configuration error:', error);
    return new NextResponse('Publishing is not configured. See the deployment instructions.', { status: 503 });
  }
}
