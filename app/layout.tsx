import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import { site } from "@/lib/site";

const SITE_URL = "https://x64cal.github.io";
const DESC = "Healthcare worker who also writes code. Headed for the ER, building things along the way. Resume, projects, and notes from medicine and tech.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: DESC,
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: DESC,
    url: SITE_URL + "/",
    siteName: site.name,
    type: "website",
    images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.role}`,
    description: DESC,
    images: [`${SITE_URL}/og.png`],
  },
};

export const viewport = {
  themeColor: "#070d11",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg`} type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap">
            <a className="brand" href={`${process.env.NEXT_PUBLIC_BASE_PATH}/`}>
              <svg className="brand-nurse" viewBox="0 0 24 32" width="20" height="27" aria-hidden="true">
                {/* head */}
                <circle cx="12" cy="5" r="3.6" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
                {/* arms */}
                <path d="M6.2 12.5 L3 19.5 M17.8 12.5 L21 19.5" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
                {/* scrub top with a V-neck */}
                <path d="M7 10.5 L10 9.6 L12 12.6 L14 9.6 L17 10.5 L18.4 13.2 L16.6 14 L16.6 20.5 L7.4 20.5 L7.4 14 L5.6 13.2 Z" fill="var(--cyan)" />
                {/* stethoscope around the neck */}
                <path d="M10 9.9 Q9.2 15 12 16.2 Q14.8 15 14 9.9" fill="none" stroke="var(--bg)" strokeWidth="1" />
                <circle cx="12" cy="16.6" r="1" fill="var(--bg)" />
                {/* scrub pants */}
                <path d="M7.4 20.5 L16.6 20.5 L16.2 30.5 L12.9 30.5 L12 24 L11.1 30.5 L7.8 30.5 Z" fill="var(--cyan)" opacity=".75" />
              </svg>
              {site.name}
            </a>
            <Nav />
          </div>
        </header>
        <main>
          <div className="wrap">{children}</div>
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <span>
              {site.name}, {site.location}
            </span>
            <span className="footer-links">
              <a href={`mailto:${site.email}`}>Email</a>
              <a href={site.linkedin}>LinkedIn</a>
              {site.github ? <a href={site.github}>GitHub</a> : null}
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
