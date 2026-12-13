import { NextResponse } from 'next/server';
import { config, sessionName } from '@/lib/auth';

export async function POST(request) {
  const { origin } = config();
  if (request.headers.get('origin') !== origin) return new NextResponse('Invalid request origin.', { status: 403 });
  const response = NextResponse.redirect(`${origin}/admin`, 303);
  response.cookies.delete(sessionName);
  return response;
}
