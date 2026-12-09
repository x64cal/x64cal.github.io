import Link from "next/link";
import { MODULES, getLessons } from "@/lib/learn";

export const metadata = {
  title: "Learn",
  description: "Free courses I wrote for people starting from zero in healthcare, with short lessons and self-checks.",
};

export default function Learn() {
  return (
    <>
      <h1>Learn</h1>
      <p className="page-intro">
        Courses I wrote for the stuff I had to learn on the way to nursing and EMS. Short lessons, plain English,
        and questions at the end of each one so you know it actually stuck. Free, no account, progress saves in your
        browser.
      </p>

      <div className="learn-modules">
        {MODULES.map((m) => {
          const lessons = getLessons(m.slug);
          const minutes = lessons.reduce((n, l) => n + l.minutes, 0);
          return (
            <Link key={m.slug} href={`/learn/${m.slug}/`} className="learn-module">
              <span className="learn-module-kicker">
                {lessons.length} {m.unit.toLowerCase()}s · about {minutes >= 90 ? `${Math.round(minutes / 60)} hours` : `${minutes} min`}
              </span>
              <span className="learn-module-title">{m.title}</span>
              <span className="learn-module-blurb">{m.blurb}</span>
              <span className="learn-module-go">Start the course →</span>
            </Link>
          );
        })}
      </div>

      <p className="page-intro" style={{ marginTop: 32, fontSize: ".9rem", color: "var(--muted)" }}>
        More courses coming as I go through school. Want quick practice instead? The <Link href="/study/">Study</Link>{" "}
        page has the quizzes and trainers.
      </p>
    </>
  );
}
