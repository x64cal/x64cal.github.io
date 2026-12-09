import { getLessons, AP_QUIZ_URL } from "@/lib/learn";
import LearnProgress from "@/components/LearnProgress";

export const metadata = {
  title: "Learn A&P",
  description:
    "A free anatomy and physiology course written for people starting from zero. Fifteen short lessons, every body system, with self-checks that lead into the A&P Quiz.",
};

export default function Learn() {
  const lessons = getLessons().map(({ slug, order, part, title, summary, minutes }) => ({
    slug,
    order,
    part,
    title,
    summary,
    minutes,
  }));
  const total = getLessons().reduce((n, l) => n + l.minutes, 0);
  return (
    <>
      <h1>Learn A&amp;P</h1>
      <p className="page-intro">
        Anatomy and physiology from zero. Anatomy is what the body is built from and where things are. Physiology is
        how those parts work. Every nursing and EMS class after this one assumes you know both, so this is where I
        started, and I wrote it the way I wish someone had explained it to me.
      </p>

      <div className="learn-how">
        <h2>How to use this</h2>
        <ol>
          <li>Go in order. Lessons 1 to 3 are the vocabulary and chemistry everything else is built on.</li>
          <li>Read a lesson, then answer its &quot;Check yourself&quot; questions without scrolling back up.</li>
          <li>
            Missed one? Reread that section. Got them all? Take that system&apos;s section of the{" "}
            <a href={AP_QUIZ_URL}>A&amp;P Quiz</a>, which goes deeper.
          </li>
          <li>Come back the next day and redo the checks. Recall a day later is what sticks on test day.</li>
        </ol>
        <p className="learn-total">
          {lessons.length} lessons, about {Math.round(total / 60)} hours of reading total. Progress saves in your browser.
        </p>
      </div>

      <LearnProgress lessons={lessons} />

      <p className="page-intro" style={{ marginTop: 36, fontSize: ".9rem", color: "var(--muted)" }}>
        Written at an intro A&amp;P level as a study aid. It doesn&apos;t replace your textbook or your instructor, and
        if they say something different, go with them.
      </p>
    </>
  );
}
