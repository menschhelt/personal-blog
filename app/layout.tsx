import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sihoonkim.vercel.app"),
  title: {
    default: "Sihoon Kim",
    template: "%s — Sihoon Kim",
  },
  description:
    "시스템, 모델의 원리, 그리고 우리가 무엇에 속고 있는지에 대한 기록.",
  openGraph: {
    title: "Sihoon Kim",
    description:
      "시스템, 모델의 원리, 그리고 우리가 무엇에 속고 있는지에 대한 기록.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark' || t === 'light') {
      document.documentElement.setAttribute('data-theme', t);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap"
        />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>
        <div className="frame">
          <header className="site-header">
            <Link href="/" className="wordmark">
              Sihoon Kim
            </Link>
            <nav className="site-nav" aria-label="주 메뉴">
              <Link href="/">Writing</Link>
              <Link href="/about">About</Link>
              <a
                href="https://github.com/menschhelt"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <ThemeToggle />
            </nav>
          </header>

          <main>{children}</main>

          <footer className="site-footer">
            <span>© {new Date().getFullYear()} Sihoon Kim</span>
            <div className="footer-links">
              <a
                href="https://github.com/menschhelt"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a href="mailto:menschhelt329@gmail.com">Email</a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
