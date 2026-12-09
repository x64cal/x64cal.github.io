import fs from "fs";
import path from "path";
import matter from "gray-matter";

// The A&P learning module. Each lesson is a markdown file in /content/learn.
// Front matter holds the unit info and the "check yourself" questions;
// the body is the lesson itself.

export type Check = {
  q: string;
  choices: string[];
  answer: number; // index into choices
  why: string;
};

export type Lesson = {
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

const dir = path.join(process.cwd(), "content", "learn");

export const AP_QUIZ_URL = "https://x64cal.github.io/ap-quiz/";

export function getLessons(): Lesson[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return {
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

export function getLesson(slug: string): Lesson | undefined {
  return getLessons().find((l) => l.slug === slug);
}
