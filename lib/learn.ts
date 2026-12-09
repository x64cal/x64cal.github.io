import fs from "fs";
import path from "path";
import matter from "gray-matter";

// The Learn section. Each module is a folder in /content/learn, listed in
// MODULES below. Each lesson is a markdown file in that folder: front matter
// holds the lesson info and the "check yourself" questions, the body is the lesson.
//
// To add a module: add an entry to MODULES and make content/learn/<slug>/.

export type Module = {
  slug: string;
  title: string;
  short: string; // nav-friendly name
  intro: string;
  blurb: string; // one line for the Learn hub
  quizName?: string;
  quizUrl?: string;
  note?: string;
};

export const MODULES: Module[] = [
  {
    slug: "anatomy-physiology",
    title: "Anatomy & Physiology",
    short: "A&P",
    intro:
      "Anatomy and physiology from zero. Anatomy is what the body is built from and where things are. Physiology is how those parts work. Every nursing and EMS class after this one assumes you know both, so this is where I started, and I wrote it the way I wish someone had explained it to me.",
    blurb: "Every body system from zero, with self-checks that lead into the A&P Quiz.",
    quizName: "A&P Quiz",
    quizUrl: "https://x64cal.github.io/ap-quiz/",
    note: "Written at an intro A&P level as a study aid. It doesn't replace your textbook or your instructor, and if they say something different, go with them.",
  },
];

export type Check = {
  q: string;
  choices: string[];
  answer: number; // index into choices
  why: string;
};

export type Lesson = {
  module: string;
  slug: string;
  order: number;
  part: string;
  title: string;
  summary: string;
  minutes: number;
  goals: string[];
  quizSection: string;
  checks: Check[];
  body: string;
};

const root = path.join(process.cwd(), "content", "learn");

export function getModule(slug: string): Module | undefined {
  return MODULES.find((m) => m.slug === slug);
}

export function getLessons(module: string): Lesson[] {
  const dir = path.join(root, module);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return {
        module,
        slug: file.replace(/\.md$/, "").replace(/^\d+-/, ""),
        order: Number(data.order ?? 0),
        part: data.part ?? "",
        title: data.title ?? file,
        summary: data.summary ?? "",
        minutes: Number(data.minutes ?? 10),
        goals: data.goals ?? [],
        quizSection: data.quizSection ?? "",
        checks: data.checks ?? [],
        body: content,
      } as Lesson;
    })
    .sort((a, b) => a.order - b.order);
}
