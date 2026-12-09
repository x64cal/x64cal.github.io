export const metadata = {
  title: "Study",
  description: "Free, open-source study tools I built for EMS and nursing: ECG rhythms, NREMT, NCLEX, CNA and A&P practice, EMS drugs, and med math.",
};

const tools = [
  {
    name: "Learn A&P",
    blurb: "A from-zero anatomy and physiology course: fifteen short lessons, every body system, with self-checks that lead into the A&P Quiz.",
    tags: ["15 lessons", "Beginner"],
    url: "/learn/anatomy-physiology/",
    accent: "var(--lime)",
  },
  {
    name: "CNA Skills Drills",
    blurb: "Every Wisconsin nurse aide skill as a drag-and-drop drill. Put the steps in order until you can do it in your sleep.",
    tags: ["18 skills", "Drag to order"],
    url: "/learn/cna-skills/",
    accent: "var(--lime)",
  },
  {
    name: "ECG Rhythm Trainer",
    blurb: "Live monitor-style rhythm strips. Call the rhythm, learn the tells, and phone a paramedic for a hint.",
    tags: ["9 rhythms", "No-repeat"],
    url: "https://x64cal.github.io/ecg-trainer/",
    accent: "var(--cyan)",
  },
  {
    name: "NREMT Quiz",
    blurb: "Practice at EMT and Paramedic levels across all five domains, with an explanation and a memory hook on every answer.",
    tags: ["EMT + Medic", "~150 Qs"],
    url: "https://x64cal.github.io/nremt-quiz/",
    accent: "var(--alert)",
  },
  {
    name: "NCLEX Quiz",
    blurb: "NCLEX-RN prep across every client needs area, with select all that apply, a lab values drill, and the mnemonics that matter.",
    tags: ["175 Qs", "SATA", "Labs drill"],
    url: "https://x64cal.github.io/nclex-quiz/",
    accent: "var(--cyan)",
  },
  {
    name: "CNA Quiz",
    blurb: "Nurse aide practice across personal care, safety, infection control, residents' rights, and nursing skills.",
    tags: ["50 Qs", "Phone an LPN"],
    url: "https://x64cal.github.io/cna-quiz/",
    accent: "var(--lime)",
  },
  {
    name: "A&P Quiz",
    blurb: "Anatomy and physiology across every body system, reworded every time, with mnemonics and a heart blood flow drill.",
    tags: ["245 Qs", "Flow drill"],
    url: "https://x64cal.github.io/ap-quiz/",
    accent: "var(--alert)",
  },
  {
    name: "EMS Drug Deck",
    blurb: "Flashcards and a quiz for the must-know drugs: class, indication, dose, route, cautions, and a pearl.",
    tags: ["~25 drugs", "Flashcards"],
    url: "https://x64cal.github.io/ems-drugs/",
    accent: "var(--amber)",
  },
  {
    name: "Med Math Trainer",
    blurb: "Drip rates, mL/hr, weight-based doses, and mcg/kg/min, with worked solutions and live calculators.",
    tags: ["Generated", "Calculators"],
    url: "https://x64cal.github.io/med-math/",
    accent: "var(--cyan)",
  },
];

export default function Study() {
  return (
    <>
      <h1>Study</h1>
      <p className="page-intro">
        Free, open-source tools I built to study for EMS and nursing, and opened up for anyone else on the same path.
        They run in any browser, work offline, and install to your phone's home screen.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 16,
          marginTop: 28,
        }}
      >
        {tools.map((t) => (
          <a
            key={t.url}
            href={t.url}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              padding: "20px 20px 22px",
              border: "1px solid var(--line)",
              borderLeft: `3px solid ${t.accent}`,
              borderRadius: 14,
              background: "var(--panel)",
              textDecoration: "none",
              color: "var(--ink)",
            }}
          >
            <span style={{ fontSize: "1.18rem", fontWeight: 600, letterSpacing: "-0.01em" }}>{t.name}</span>
            <span style={{ color: "var(--muted)", fontSize: ".95rem", lineHeight: 1.5, flex: 1 }}>{t.blurb}</span>
            <span style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 2 }}>
              {t.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: ".66rem",
                    textTransform: "uppercase",
                    letterSpacing: ".06em",
                    color: "var(--muted)",
                    border: "1px solid var(--line)",
                    borderRadius: 999,
                    padding: "3px 9px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </span>
            <span style={{ color: t.accent, fontFamily: "var(--mono)", fontSize: ".8rem", marginTop: 4 }}>
              Open the tool →
            </span>
          </a>
        ))}
      </div>

      <p className="page-intro" style={{ marginTop: 32, fontSize: ".9rem", color: "var(--muted)" }}>
        Every one is a single HTML file with no tracking and no accounts. Source for all of them is on{" "}
        <a href="https://github.com/x64cal">GitHub</a>.
      </p>
    </>
  );
}
