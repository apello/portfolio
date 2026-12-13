import Link from 'next/link';
import { session } from '@/lib/auth';
import Publisher from '@/components/publisher';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Publish', robots: { index: false, follow: false } };

export default async function Admin({ searchParams }) {
  const current = await session();
  const params = await searchParams;
  return <section className="admin-page"><p className="back"><Link href="/">← Home</Link></p><h1>Publish<span className="period">.</span></h1>{current ? <><p>Signed in as {current.login}. New content is committed to GitHub and appears after the site redeploys.</p><form action="/api/auth/logout" method="post"><button type="submit" className="button">Sign out</button></form><Publisher /></> : <><p>Sign in with the GitHub account that owns this portfolio to publish writing and photographs.</p>{params.error && <p className="form-message" role="alert">Sign-in failed. Check that you authorized the correct GitHub account and try again.</p>}<a className="button" href="/api/auth/login">Sign in with GitHub</a></>}</section>;
}
