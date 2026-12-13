import Script from 'next/script';
import { GeistSans } from 'geist/font/sans';
import ArrowIcon from '@/components/arrow-icon';
import ScrollToTop from '@/components/scroll-to-top';
import SiteHeader from '@/components/site-header';
import './globals.css';

export const metadata = {
  title: { default: 'Abdirahman Nur', template: '%s | Abdirahman Nur' },
  description: 'Software engineering, writing, and photography by Abdirahman Nur.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <body>
        <Script id="theme-preference" strategy="beforeInteractive">{`try { var theme = localStorage.getItem('theme'); if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme; } catch (error) { console.warn('Could not load theme preference:', error); }`}</Script>
        <div className="shell">
          <SiteHeader />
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
