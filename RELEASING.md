# Updating and releasing seyyone.com

Every change pushed to the `main` branch goes live on **https://seyyone.com** automatically, about 3–5 minutes later.
No server login is needed.

## 1. Make the change

| What you want to change | Where it is |
|---|---|
| A page's text/layout | `app/<page>/page.tsx` (e.g. `app/career/page.tsx`, `app/about/page.tsx`); home page is `app/page.tsx` |
| Shared parts (header, footer, sections) | `components/` |
| Site-wide text, links, form keys | `lib/` and `data/` (e.g. `constants.ts`) |
| Images, logos, PDFs | `public/` |

**Small text edits** can be done right on GitHub: open the file → ✏️ (Edit) → change → **Commit changes** to `main`.

**Bigger changes** — work on your computer and preview first:

```bash
git pull
npm install
npm run dev          # preview at http://localhost:3000
npm run build        # must finish without errors before you push
git add -A && git commit -m "Career page: add US AR openings"
git push
```

## 2. Release

Pushing to `main` *is* the release. Watch it in the repo's **Actions** tab:

1. **build** — GitHub builds the site. If it fails (red ❌), nothing is released and the current site stays up. Open the run, read the error, fix, push again.
2. **release** — the server pulls the new code and swaps it in. The last line says `LIVE: https://seyyone.com is serving <commit>`.

Then open https://seyyone.com (hard refresh: Ctrl/Cmd + Shift + R) and check your change.

## Safer option for bigger changes

Push to a new branch and open a **Pull Request**. GitHub builds it (✅/❌) without releasing.
Merge the PR into `main` when it's green — that releases it.

## Undo a bad release

On GitHub: open the commit → **Revert** (or `git revert <commit> && git push`). The revert is released like any change.

## Re-release without a change

Actions tab → **Build and release seyyone.com** → **Run workflow** → `main`.

## Need help

Build fails and you can't tell why, or the site is down → contact PortX (Arun).
