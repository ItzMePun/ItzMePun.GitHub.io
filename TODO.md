# Portfolio to-do list

Reviewed 2026-12-11 against commit `46c2b98`. Tick items off as you go and add the date.
Numbers are stable IDs, so you can say "do C1 and U4".

Priority key: **P0** = the live site is broken or wrong · **P1** = visible to visitors · **P2** = polish / code health

Status key: `[x]` done · `[~]` partly done (see note) · `[ ]` open · 🙋 needs Pun's input (content, photos or a choice)

> **2026-12-11 fix pass** (committed and pushed to `main`): everything that needed no input is done.
> Lint, typecheck, asset check and `pnpm build` all pass. Photos and write-ups are deferred by Pun.

---

## 🚨 Blockers

- [x] **B1 · P0 · Deploys failing since 26 Sep 2026.** Typed the `experience` prop (`Experience` is now exported from
      `lib/getExperience.ts`). Build passes. _(2026-12-11)_
- [x] **B2 · P0 · Wrong-case image paths 404 on GitHub Pages.** Every file in `public/` renamed to lowercase-with-hyphens
      (resume PDF kept as is so existing links to it don't break); all references updated. _(2026-12-11)_
- [x] **B3 · P0 · Dead "Personal" link.** Now uses `NavLinks.personal` (`/Personal`). _(2026-12-11)_
- [x] **B4 · P1 · Stale `.next` cache broke local builds.** Deleted. _(2026-12-11)_

## 🧩 Unfinished work

- [~] **U1 · Personal page placeholders.** Music, Video and CAD are **hidden** from `/Personal` until ready (components kept in
      `app/ui/personal/`). 🙋 Needs photos + text for each, then re-add them in `app/Personal/page.tsx`.
- [x] **U2 · Volleyball "write more" removed**, "ameture" → "amateur", better alt text. 🙋 Add more text if you want.
- [ ] **U3 · Hero has no photo.** 🙋 Needs a headshot (put it in `public/profile/`, then uncomment the `<img>` in
      `landing-page-hero-section.tsx`).
- [x] **U4 · Hero "Learn more about me" → `#about`, "Projects" → `/Projects`.** _(2026-12-11)_
- [~] **U5 · Empty projects.** Typo "mDesigned" fixed; empty projects now show their summary instead of "not done yet";
      pulse oximeter's missing thumbnail removed from its frontmatter. 🙋 Write-ups for charging trolley + pulse oximeter,
      and a pulse oximeter photo.
- [ ] **U6 · Formula Student experience still says "something about what i did..."** 🙋
- [x] **U7 · Project galleries** now render every image in the project's `pictures` folder (thumbnail excluded). _(2026-12-11)_
- [~] **U8 · Broken links in write-ups.** Kaggle, Chula and GitHub links fixed, raw HTML converted to markdown, the cut-off
      line finished. 🙋 EEEBot still says "3 technical reports which can be seen below": add the reports or remove the line.
- [x] **U9 · Education cards** use the site palette (`bg-light-color-1`) and proper heading levels. 🙋 Any further styling is a design call.
- [ ] **U10 · "Currently Learning" list is empty** (`lib/skills.ts`). It's hidden while empty. 🙋 Fill it if you want it.
- [x] **U11 · Experience page** reworked: no fixed height, employer shown, logo + text stack on phones, markdown styled. _(2026-12-11)_
- [x] **U12 · Project page** now has the mono font, a title, an "← All projects" link and per-page metadata. _(2026-12-11)_

## ⚠️ Concerns

- [x] **C1 · Phone numbers removed** from the contact section (Pun's call). _(2026-12-11)_ 🙋 Still open: keep Instagram on a job-hunting site?
- [x] **C2 · Page weight.** Images resized/recompressed: `public/` 41 MB → 7.5 MB. Nav buttons 4 MB → 60 KB each. _(2026-12-11)_
- [ ] **C3 · Text contrast fails accessibility** (slate on green ~2.4:1, cream on green ~1.8:1; need 4.5:1). 🙋 Needs a palette
      decision (darker green, or dark text on the green sections). The contact panel's hard-coded `text-[#EAE0C8]` too.
- [ ] **C4 · Icon-only navbar, no mobile menu.** 🙋 Design choice: add text labels under icons / a menu on phones.
- [x] **C5 · Experience section no longer crashes with fewer than 3 files** (maps over the list). _(2026-12-11)_
- [~] **C6 · Contact form.** Labels now linked to inputs. 🙋 Decide: keep `mailto:` (opens the visitor's mail app) or use a free
      form service (Formspree / Web3Forms) so it sends from the page.
- [x] **C7 · Debug `console.log`s removed.** _(2026-12-11)_
- [x] **C8 · Lint clean (0 errors)**; CI now runs the asset check and lint before building. _(2026-12-11)_
- [x] **C9 · Volleyball `fill` images** have `relative` parents and distinct alt text. _(2026-12-11)_
- [x] **C10 · One `<h1>` per page**; sections use `<h2>`. _(2026-12-11)_

## ✨ Improvements

### Content & first impression
- [ ] **I1 · Hero tagline** ("ECE student at Nottingham, looking for 2027 internships") + photo + two buttons. 🙋 Your wording.
- [~] **I2 · Featured projects** now come from `featured: 1|2|3` in each project's frontmatter (same three as before).
      🙋 Decide whether to move the Shell internship / strongest work higher on the home page.
- [x] **I3 · Typos fixed** across projects, experience, about, skills and contact (only clear spelling/grammar; wording untouched). _(2026-12-11)_
- [ ] **I4 · One-line result at the top of each project** (role, outcome, tech). 🙋 Content.
- [ ] **I5 · Resume as a real button** next to the tilted paper. 🙋 Design call.

### Design (taste-skill lens) — all 🙋 design decisions
- [ ] **I6 · One shared container width** so left/right edges line up across sections.
- [~] **I7 · Hover feedback.** Added to hero buttons and project gallery photos. Still open: whole project card clickable, card lift.
- [ ] **I8 · Swap soft-skill cards** ("Researching", "Problem Solving") for tools you used (TensorFlow, ESP32, Raspberry Pi, SQL, Git, Onshape). 🙋
- [ ] **I9 · Fewer tilted elements** (keep one signature tilt).

### SEO, sharing & metadata
- [x] **I10 · Per-page titles and descriptions** ("Projects | Pun Phanasomburna", project name on project pages). _(2026-12-11)_
- [~] **I11 · Favicon** added (your logo, `app/icon.svg`); Open Graph basics set, project pages share their thumbnail.
      🙋 A share image for the home page (e.g. your headshot + name) once U3 exists.
- [x] **I12 · `sitemap.xml` and `robots.txt`** generated at build. _(2026-12-11)_

### Code health (ponytail lean pass)
- [x] **I13 · Dead code deleted:** `lib/gallery.ts`, `content/personal/gallery.md`, `ExperienceLinks`, `ProfileLinks`,
      `react-textfit`, unused imports, `placeholder.jpg` fallback. _(2026-12-11)_
- [~] **I14 · Content loading.** `lib/projects.ts` simplified (one `readProject`, `getProjectSlugs` reused by static params and
      sitemap). Experience/profile loaders left separate: merging them would add code, not remove it.
- [x] **I15 · Lowercase routes** (`/projects`, `/personal`, `/experience`). Old capitalised URLs now 404. _(2026-12-11)_
- [x] **I16 · Class-name typos fixed** (`bg-amber`, `justfify-start`, `warp-break-word`, `bord`, `scrollbar-width`, `en-UK`). _(2026-12-11)_
- [x] **I17 · `pnpm check:assets`** (`scripts/check-asset-paths.mjs`) fails on any wrong-case or missing image path; runs in CI. _(2026-12-11)_
- [x] **I18 · README** rewritten: run, add content, deploy. _(2026-12-11)_

## 🗂️ Other / nice to have

- [x] **O1 · Project order** stays alphabetical (Pun's call, 2026-12-11).
- [ ] **O2 · Thai name hidden on mobile** — intended? 🙋
- [x] **O3 · Unused photos** (`fobisia-2.jpeg`, `img_8810/8814/8889.jpg`) kept for later (Pun's call, 2026-12-11).
- [ ] **O4 · Node 22 in CI** — fine; bump to 24 only if you want.
- [ ] **O5 · Analytics** (GoatCounter / Plausible). 🙋
