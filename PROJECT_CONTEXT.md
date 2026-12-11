# Project context: Pun's portfolio site

Living notes for anyone (human or AI) picking this project up. Update the **Status** and **Decisions**
sections whenever something changes. The task list lives in [TODO.md](TODO.md).

_Last updated: 2026-12-11 (fix pass merged to `main`)_

## What it is

Personal portfolio for Pun Phanasomburna, an Electronic & Computer Engineering student at the University of
Nottingham, aimed at recruiters for internships. Live at **https://itzmepun.github.io** (GitHub Pages, user site
`ItzMePun/ItzMePun.github.io`).

## Stack

| Thing | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, React Compiler on |
| Output | Static export (`output: "export"`, `trailingSlash: true`, `images.unoptimized: true`) → `out/` |
| Styling | Tailwind CSS v4 via `@tailwindcss/postcss`; colours are CSS variables in `app/globals.css`, mapped in `tailwind.config.ts` |
| Content | Markdown + YAML frontmatter in `content/`, parsed with `gray-matter`, rendered with `react-markdown` + `remark-gfm` |
| UI bits | `@headlessui/react` (education dropdown), `@heroicons/react`, `react-icons`, `clsx` |
| Font | IBM Plex Mono 400 (`app/ui/fonts.ts`) |
| Package manager | pnpm 10 |
| Deploy | `.github/workflows/deploy.yml`: push to `main` → build → GitHub Pages (Node 22) |
| Checks | No tests. CI runs `pnpm check:assets` (exact-case image paths) → `pnpm lint` → `next build` (type-checks). |

## Structure

```
app/
  layout.tsx              root layout + fixed NavBar
  page.tsx                landing: Hero → About → Experience → Featured projects → Skills → Contact
  projects/page.tsx       all projects grid
  projects/[id]/page.tsx  one project (static params from content/projects/*.project.md)
  experience/page.tsx     all experiences
  personal/page.tsx       hobbies: volleyball; music / video / CAD components exist but are hidden until finished
  icon.svg, robots.ts, sitemap.ts   favicon + SEO files (static)
  ui/                     section components, grouped by page (landing_page/, personal/, projects_page/, nav/)
lib/
  projects.ts             read project markdown → ProjectProps (featured flag, gallery from pictures folder, drops missing thumbnails)
  getExperience.ts        read experience markdown, sort by end date, format dates
  profile.ts              about text + resume path
  links.ts, skills.ts, contact-info.ts   hard-coded data
  site.ts                 SITE_URL
  props.ts                shared TS types
scripts/check-asset-paths.mjs   CI check: every image path exists in public/ with exact case
content/
  projects/<slug>.project.md     frontmatter: name, thumbnail, summary, pictures (folder), featured (optional number)
  profile/experience/*.md        frontmatter: role, employer, startDate, endDate ('current' allowed), summary, thumbnail
  personal/about.md              plain text about-me
public/                   images (~7.5 MB, all lowercase names), resume PDF, nav button PNGs
```

**How to add a project:** create `content/projects/<slug>.project.md`, put images in `public/project/<folder>/`
(lowercase file names!). It appears on `/projects` automatically, with every image in its `pictures` folder as a gallery.
To feature it on the home page add `featured: <n>` (1 = first).

**How to add an experience:** create a `.md` in `content/profile/experience/`. The home page shows the 3 most recent by end date.

## Run locally

```powershell
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static site in out/
pnpm lint
pnpm typecheck
pnpm check:assets # exact-case image path check (same as CI)
```

## Decisions (and why)

- **Static export to GitHub Pages**: free hosting, no server. Consequences: no Next image optimisation (images must be
  pre-sized by hand), no API routes (contact form uses `mailto:`), and paths are **case-sensitive** online even though
  Windows isn't.
- **Content in markdown files**: edit text without touching components.
- **Photography section removed** (commit `752a8fc`); `lib/gallery.ts` and `content/personal/gallery.md` were left behind.
- **Experience detail pages (`/Experience/[id]`) removed** (commit `46c2b98`, "stuff I haven't finished") in favour of one list page.
- **All files in `public/` are lowercase-with-hyphens** (2026-12-11) so paths can't break on case-sensitive hosting.
  Exception: `profile/Pun_Phanasomburna_Resume.pdf` keeps its name so existing links to it keep working.
- **Images are pre-shrunk by hand** (max 1920 px, nav icons 400 px) because static export can't optimise them.
- **Unfinished Personal sections are hidden, not deleted** (same approach as commit `46c2b98`).
- **Featured projects live in frontmatter** (`featured: n`), not a hard-coded list.
- **Lowercase page URLs** (`/projects`, `/personal`, `/experience`) since 2026-12-11; old capitalised URLs 404.
- **No phone numbers on the site** (Pun's call, 2026-12-11).
- **Project order stays alphabetical; unused volleyball photos kept** (Pun's call, 2026-12-11).
- **Colour palette**: cream `#EAE0C8`, green `#4ABA94`, slate `#536878`, teal `#055254`, coral accent `#ED6A5A`; dark mode swaps light/dark.

## Status (2026-12-11, after fix pass)

- 🟢 Fix pass pushed to `main` (deploys of `73c1082`…`46c2b98` had failed on a type error, now fixed).
- 🟢 Build, lint, typecheck and asset check pass locally. Landing, Projects (9 pages + galleries), Experience, Personal
  (volleyball) all render.
- 🟡 Deferred by Pun: headshot, write-ups (charging trolley, pulse oximeter, Formula Student), Personal sections.
  Open choices: contrast palette (suggestions shown 2026-12-11), navbar on phones, contact form service. See 🙋 items in [TODO.md](TODO.md).

## Redesign: Desk OS (branch `prototype`, 2026-12-11)

Pun picked the **Desk OS** direction (a retro desktop; after henryheffernan.com, lynnandtonic.com, jesse-zhou.com).
On `prototype` the home page `/` is the Desk OS (`app/ui/desk/`). Desktop icons reuse the hand-drawn nav buttons.
Windows read the same markdown: projects (`content/projects`), experience (`content/profile/experience`, one window
per file), personal (`content/personal/hobbies/*.md`, `order:` in frontmatter; placeholders say "I'll get to it.").

- **Old site** moved to `/classic` (plus `/projects`, `/experience`, `/personal`), reached from the faint lock icon in
  the menu bar with a password (`password` for now; hash in `app/ui/desk/archive.ts`). GitHub Pages is static, so this
  only hides the pages: anyone reading the JS can get in. Project detail pages `/projects/<slug>` stay public.
- **Branches:** `archive/current-site` = `main` before the redesign (pushed). `archive/prototype-variants` = the four
  directions (studio/garden/desk/plain) with the switcher (local only, as Pun asked).
- Not merged to `main` yet: Pun reviews first. Pushing `prototype` does not deploy.
- Idea for later: put the OS on the monitor of a 3D desk (needs a model + three.js).

## Working agreements

- Ask before changing any file (from the user's CLAUDE.md).
- Don't commit or push unless asked.
- After code changes, run `graphify update .` if a `graphify-out/` graph exists (none in this repo yet).
- Keep changes small and lean (ponytail): delete before adding, no new dependencies without a reason.

## Review log

- **2026-12-11** Full review (ponytail-audit, taste-skill, karpathy guidelines). Checked: every source file, all content,
  `tsc`, `eslint`, local build, last 5 CI runs, and live URLs. Findings → [TODO.md](TODO.md).
- **2026-12-11** Fix pass: everything not needing input (blockers, lint, a11y, dead code, images, SEO, CI checks, README).
  Verified with lint, typecheck, asset check, `pnpm build` and a browser check of the built site.
