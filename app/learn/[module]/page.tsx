import Link from "next/link";
import { notFound } from "next/navigation";
import { MODULES, getModule, getLessons } from "@/lib/learn";
import LearnProgress from "@/components/LearnProgress";

export function generateStaticParams() {
  return MODULES.map((m) => ({ module: m.slug }));
}

export function generateMetadata({ params }: { params: { module: string } }) {
  const m = getModule(params.module);
  return { title: m ? `${m.title} · Learn` : "Learn", description: m?.blurb };
}

export default function ModulePage({ params }: { params: { module: string } }) {
  const m = getModule(params.module);
  if (!m) notFound();
  const all = getLessons(m.slug);
  const lessons = all.map(({ slug, order, part, title, summary, minutes }) => ({
    slug,
    order,
    part,
    title,
    summary,
    minutes,
  }));
  const total = all.reduce((n, l) => n + l.minutes, 0);

  return (
    <>
      <Link className="back" href="/learn/">
        All courses
      </Link>
      <h1>{m.title}</h1>
      <p className="page-intro">{m.intro}</p>

      <div className="learn-how">
        <h2>How to use this</h2>
        <ol>
          <li>Go in order. The first few lessons are the vocabulary everything else is built on.</li>
          <li>Read a lesson, then answer its &quot;Check yourself&quot; questions without scrolling back up.</li>
          <li>
            Missed one? Reread that section.
            {m.quizUrl ? (
              <>
                {" "}
                Got them all? Take that topic&apos;s section of the <a href={m.quizUrl}>{m.quizName}</a>, which goes
                deeper.
              </>
            ) : null}
          </li>
          <li>Come back the next day and redo the checks. Recall a day later is what sticks on test day.</li>
        </ol>
        <p className="learn-total">
          {lessons.length} lessons, about {Math.round(total / 60)} hours of reading total. Progress saves in your browser.
        </p>
      </div>

      <LearnProgress module={m.slug} lessons={lessons} />

      {m.note ? (
        <p className="page-intro" style={{ marginTop: 36, fontSize: ".9rem", color: "var(--muted)" }}>
          {m.note}
        </p>
      ) : null}
    </>
  );
}
