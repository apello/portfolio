import Link from 'next/link';

export default function ArrowLink({ href, children, className = '' }) {
  return <Link href={href} className={`arrow-link ${className}`}><span>{children}</span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 12.5 12 4M4.5 4H12v7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></Link>;
}
