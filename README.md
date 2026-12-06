# 🩺 calvin-site

My personal site, where the medicine and the code both live. Resume, projects, milestones, and notes, with a look built to feel like a patient monitor.

### ▶️ **[x64cal.github.io/calvin-site](https://x64cal.github.io/calvin-site/)**

---

## ✨ What's on it

- 🫀 A home page with a live "what I'm probably doing" status (keyed to my shift schedule), a vitals card with a drifting heart rate, and an SBAR handoff that introduces me in the format nurses use at shift change
- 📂 **Projects** — the tools and apps I've built, medical and tech
- 🗓️ **Milestones** — the road from CNA to paramedic and RN, certs and jobs and school
- 📝 **Notes** — short pieces on where I'm headed and what I'm learning
- 📄 A resume page, all driven from one data file

## 🎨 The look

A dark "Monitor" theme: phosphor cyan, an animated ECG trace in the hero, a live vitals card, and an ER tracking board for the projects. Light-touch where it counts, techy where it earns it.

## 🧩 How it's organized

Everything is content, so adding to the site takes a minute:

- Site info, resume, skills, and the About page live in `lib/site.ts`
- Each **project**, **milestone**, and **note** is a markdown file in `content/`

**New project** → `content/projects/my-project.md`:

```md
---
title: My project
date: 2027-02-01
summary: One line about it.
type: tech        # tech or clinical
status: active    # active, shipped, paused, idea
tags: [Swift, macOS]
---

The write-up goes here. Code blocks get a VS Code style automatically.
```

Milestones and notes follow the same pattern in their folders.

## 🛠️ Run it locally

1. Install Node.js 20 or newer
2. `npm install`
3. `npm run dev`, then open http://localhost:3000

## 🚀 Tech & deploy

Built with **Next.js** (App Router) and TypeScript, exported as a fully static site and hosted free on **GitHub Pages**. Markdown is parsed with gray-matter and remark, code is highlighted with highlight.js, and every push to `main` redeploys automatically.

## 📄 License

Personal project by Calvin Spear. Code is free to learn from; the writing and personal content are mine. ⚕️💻
