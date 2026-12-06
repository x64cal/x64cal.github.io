import Link from "next/link";
import Nurse from "@/components/Nurse";
import { site, sbar } from "@/lib/site";
import { getEntries } from "@/lib/content";
import EntryList from "@/components/EntryList";
import ProjectBoard from "@/components/ProjectBoard";
import Timeline from "@/components/Timeline";
import Ecg from "@/components/Ecg";
import Badge from "@/components/Badge";
import Status from "@/components/Status";

const rows = [
  { letter: "S", title: "Situation", text: sbar.situation },
  { letter: "B", title: "Background", text: sbar.background },
  { letter: "A", title: "Assessment", text: sbar.assessment },
  { letter: "R", title: "Recommendation", text: sbar.recommendation },
];

export default function Home() {
  const projects = getEntries("projects").slice(0, 4);
  // Home shows the next two upcoming milestones and the two most recent finished ones.
  const all = getEntries("milestones");
  const upcoming = all.filter((m) => m.status && m.status !== "done").slice(-2);
  const recent = all.filter((m) => !m.status || m.status === "done").slice(0, 2);
  const milestones = [...upcoming, ...recent];
  const notes = getEntries("blog").slice(0, 3);

  return (
    <>
      <section className="hero-band">
        <Ecg />
        <div className="hero-inner">
          <div className="hero-text">
            <div className="vitals" aria-hidden="true">
              <span>HR <b>72</b></span>
              <span>SpO2 <b>99%</b></span>
              <span>BP <b>118/76</b></span>
              <span>SHIFT <b>NOC</b></span>
            </div>
            <Status />
            <h1 className="hero-name">
              <span>
                Calvin
                <br />
                <span className="glow">Spear</span>
              </span>
              <Nurse className="hero-nurse" />
            </h1>
            <p className="lede">
              Healthcare worker who also writes code. Headed for the ER, building things along the way.
            </p>
            <div className="actions">
              <Link className="btn primary" href="/resume/">
                View resume
              </Link>
              <a className="btn ghost" href={`mailto:${site.email}`}>
                Email me
              </a>
            </div>
          </div>
          <Badge />
        </div>
      </section>

      <section className="section first">
        <div className="section-head">
          <h2>Handoff report</h2>
          <p>Who I am, in the format nurses use at shift change.</p>
        </div>
        <div className="sbar" aria-label="SBAR handoff">
          <div className="sbar-head">
            <span>Reported by {site.name}</span>
            <span>{site.location}</span>
          </div>
          {rows.map((r) => (
            <div className="sbar-row" key={r.letter}>
              <div className="sbar-letter" aria-hidden="true">
                {r.letter}
              </div>
              <div className="sbar-body">
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Projects</h2>
          <Link href="/projects/">All projects</Link>
        </div>
        <ProjectBoard entries={projects} />
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Milestones</h2>
          <Link href="/milestones/">Full timeline</Link>
        </div>
        <Timeline entries={milestones} />
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Notes</h2>
          <Link href="/blog/">All notes</Link>
        </div>
        <EntryList entries={notes} base="/blog" />
      </section>
    </>
  );
}
