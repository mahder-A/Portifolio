# Mahder Sisay — Portfolio

Built with **Next.js** (App Router, static export) and **Tailwind CSS v4**. Deployed to GitHub Pages.

## Edit the content
Almost all text lives in **`src/content/site.ts`**: hero, about, expertise, case studies, experience, tools, services and contact details. Change it, commit, and the site redeploys.

## Run it locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## How it's organised
| Path | What it is |
|---|---|
| `src/content/site.ts` | All site content |
| `src/content/types.ts` | The shape of that content |
| `src/app/page.tsx` | Home page |
| `src/app/case-studies/page.tsx` | Case studies page |
| `src/components/` | Header, footer, spiral and intro, diagrams with Replay, demos, case-study accordions |
| `src/app/globals.css` | Tailwind setup, design tokens, and the site's component styles |

### Tailwind
Colours and fonts are Tailwind theme tokens that follow light/dark mode, so you can write e.g. `bg-paper text-ink border-rule font-serif text-accent`. The site's original hand-tuned component styles (spiral, diagrams, intro animation) live in `globals.css` under `@layer components`; Tailwind utilities override them where both apply. Tailwind's CSS reset (Preflight) is deliberately not loaded, because these styles rely on normal browser defaults.

## Deploy (GitHub Pages)
`.github/workflows/deploy.yml` builds and publishes on every push to `main`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
