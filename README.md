# Pun Phanasomburna — portfolio

My personal portfolio site, live at **https://itzmepun.github.io**. Feel free to look around and contact me if you have any questions.

## Run it locally

```powershell
pnpm install
pnpm dev            # http://localhost:3000
```

Other commands:

| Command | What it does |
|---|---|
| `pnpm build` | Builds the static site into `out/` |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check |
| `pnpm check:assets` | Fails if an image path doesn't match a file in `public/` exactly (letter case matters on GitHub Pages) |

## Add content

- **Project:** add `content/projects/<slug>.project.md` with `name`, `thumbnail`, `summary`, `pictures` (a folder in `public/`, e.g. `/project/my_project/`) and optionally `featured: 1` to show it on the home page (lower number = first). Every image in the `pictures` folder appears in a gallery on the project page.
- **Experience:** add a `.md` file to `content/profile/experience/` with `role`, `employer`, `startDate`, `endDate` (or `current`), `summary`, `thumbnail`.
- **Images:** put them in `public/`, use **lowercase file names**, and keep them under ~300 KB (about 1600–1920 px wide).

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: asset check → lint → build → GitHub Pages.

More context: [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) · open tasks: [TODO.md](TODO.md)
