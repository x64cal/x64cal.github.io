import Link from "next/link";

export const metadata = { title: "404 | Flatline" };

export default function NotFound() {
  return (
    <section style={{ textAlign: "center", padding: "clamp(48px, 11vw, 120px) 0" }}>
      <p className="status is-off" style={{ justifyContent: "center" }}>
        <span className="dot" aria-hidden="true" /> No pulse on this page
      </p>
      <svg
        viewBox="0 0 420 44"
        aria-hidden="true"
        style={{ width: "100%", maxWidth: 360, height: 44, margin: "6px auto 26px", display: "block" }}
      >
        <path
          d="M0 22 H190 l6 -16 l7 32 l6 -16 H420"
          fill="none"
          stroke="var(--cyan)"
          strokeWidth="2.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <h1 style={{ fontSize: "clamp(3.2rem, 13vw, 6.5rem)", lineHeight: 0.9 }}>404</h1>
      <p className="lede" style={{ margin: "18px auto 34px", maxWidth: "38ch" }}>
        Flatline. This page has no rhythm. Let's get you back to a stable one.
      </p>
      <Link className="btn primary" href="/">
        Back to the home page
      </Link>
    </section>
  );
}
