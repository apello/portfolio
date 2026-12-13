import Link from 'next/link';
import Script from 'next/script';
import { GeistSans } from 'geist/font/sans';
import ArrowIcon from '@/components/arrow-icon';
import ScrollToTop from '@/components/scroll-to-top';
import ThemeToggle from '@/components/theme-toggle';
import './globals.css';

export const metadata = {
  title: { default: 'Abdirahman Nur', template: '%s | Abdirahman Nur' },
  description: 'Software engineering, writing, and photography by Abdirahman Nur.',
};

const links = [
  ['/', 'Home'],
  ['/experience', 'Experiences'],
  ['/blog', 'Writing'],
  ['/photography', 'Photos'],
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <body>
        <Script id="theme-preference" strategy="beforeInteractive">{`try { var theme = localStorage.getItem('theme'); if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme; } catch (error) { console.warn('Could not load theme preference:', error); }`}</Script>
        <div className="shell">
          <header className="site-header">
            <nav aria-label="Main navigation">
              {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
              <ThemeToggle />
            </nav>
          </header>
          <main>{children}</main>
          <footer className="site-footer">
            <span>Abdirahman Nur</span>
            <div><a href="https://www.linkedin.com/in/abdirahman-nur/"><ArrowIcon /> linkedin</a><a href="https://github.com/apello"><ArrowIcon /> github</a></div>
          </footer>
        </div>
        <ScrollToTop />
      </body>
    </html>
  );
}
