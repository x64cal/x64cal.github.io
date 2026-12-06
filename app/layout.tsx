import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import { site } from "@/lib/site";

const SITE_URL = "https://x64cal.github.io/calvin-site";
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
