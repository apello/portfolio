import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: { default: 'Abdirahman Nur', template: '%s | Abdirahman Nur' },
  description: 'Software engineering, writing, and photography by Abdirahman Nur.',
};

const links = [
  ['/experience', 'Experience'],
  ['/blog', 'Blog'],
  ['/photography', 'Photography'],
];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <header className="site-header">
            <Link href="/" className="site-mark" aria-label="Abdirahman Nur, home">an<span>.</span></Link>
            <nav aria-label="Main navigation">
              {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          </header>
          <main>{children}</main>
          <footer className="site-footer">
            <span>Abdirahman Nur</span>
            <div><a href="https://www.linkedin.com/in/abdirahman-nur/">LinkedIn <Arrow /></a><a href="https://github.com/apello">GitHub <Arrow /></a><Link href="/admin">Publish</Link></div>
          </footer>
        </div>
      </body>
    </html>
  );
}

function Arrow() {
  return <svg className="arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 12.5 12 4M4.5 4H12v7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
