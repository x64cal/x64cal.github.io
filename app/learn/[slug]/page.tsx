import Link from "next/link";
import { notFound } from "next/navigation";
import { getLessons, getLesson, AP_QUIZ_URL } from "@/lib/learn";
import { toHtml } from "@/lib/content";
import CheckYourself from "@/components/CheckYourself";

export function generateStaticParams() {
  return getLessons().map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const l = getLesson(params.slug);
  return { title: l ? `${l.title} · Learn A&P` : "Learn A&P", description: l?.summary };
}

export default async function LessonPage({ params }: { params: { slug: string } }) {
  const lessons = getLessons();
  const i = lessons.findIndex((l) => l.slug === params.slug);
  if (i < 0) notFound();
  const l = lessons[i];
  const prev = lessons[i - 1];
  const next = lessons[i + 1];
  const body = await toHtml(l.body);

  return (
    <article className="article lesson">
      <Link className="back" href="/learn/">
        All lessons
      </Link>
      <p className="lesson-kicker">
        Lesson {l.order} of {lessons.length} · {l.part} · {l.minutes} min
      </p>
      <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>{l.title}</h1>
      <p className="lesson-sum">{l.summary}</p>

      {l.goals.length ? (
        <div className="lesson-goals">
          <h2>By the end you can</h2>
          <ul>
            {l.goals.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />

      {l.checks.length ? <CheckYourself slug={l.slug} checks={l.checks} /> : null}

      {l.quizSection ? (
        <a className="lesson-quiz" href={AP_QUIZ_URL}>
          <span>Ready for more?</span>
          Take the <strong>{l.quizSection}</strong> questions in the A&amp;P Quiz →
        </a>
      ) : null}

      <nav className="lesson-nav" aria-label="Lessons">
        {prev ? (
          <Link href={`/learn/${prev.slug}/`}>
            <span>← Previous</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/learn/${next.slug}/`} className="next">
            <span>Next →</span>
            {next.title}
          </Link>
        ) : (
          <Link href="/learn/" className="next">
            <span>Done →</span>
            Back to all lessons
          </Link>
        )}
      </nav>
    </article>
  );
}
