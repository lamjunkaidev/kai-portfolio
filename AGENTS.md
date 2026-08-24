# AGENTS.md — Lam Junkai Portfolio

Guidance for AI assistants (and humans) working in this repo after a clone/copy.
Cursor chat history does **not** travel with the git repo — this file is the portable context.

## Project identity

- **Owner:** Lam Junkai (display: Lam Junkai)
- **Role:** Senior Full Stack & Blockchain Engineer (Hong Kong, 15+ years)
- **GitHub:** https://github.com/lamjunkai
- **LinkedIn:** https://www.linkedin.com/in/lamjunkai
- **Email:** not provided yet — contact form copies the message and opens LinkedIn
- **Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4
- **Type:** Single-page portfolio (no multi-route app required)
- **Layout source:** Daniel Guardado portfolio (now dark-theme SPA)

## Design direction

- **Dark theme** with pointer glow, card light, and scroll slide-in motion
- Accent: mint (`#3dd68c`) on near-black backgrounds
- Fonts: Syne (display) + DM Sans (body)
- Keep text readable over project preview images (image on top, white content panel below)
- Prefer clean e-commerce-inspired layout without purple-gradient “AI slop” aesthetics

## Where to edit content

| What | Where |
|------|--------|
| Name, bio, GitHub, LinkedIn, highlights | `src/data/portfolio.ts` → `PROFILE` |
| Skills (filter + % bars) | `src/data/portfolio.ts` → `SKILL_ITEMS` / `SKILL_FILTERS` |
| Projects (title, copy, stack, URL, image) | `src/data/portfolio.ts` → `PROJECTS` |
| Work experience | `src/data/portfolio.ts` → `EXPERIENCE` |
| Education | `src/data/portfolio.ts` → `EDUCATION` |
| Avatar | `public/images/avatar.png` |
| Project preview images | `public/images/projects/*.jpg` |

After changing avatar or project images, bump the `?v=` query on the path in `portfolio.ts` so browsers refresh the asset.

## App structure

```
src/
  App.tsx                 # Section composition
  index.css               # Theme tokens + utilities
  data/portfolio.ts       # All site copy & data
  components/
    Header.tsx
    Hero.tsx
    About.tsx
    Skills.tsx
    Projects.tsx
    Work.tsx
    Education.tsx
    Contact.tsx
    Footer.tsx
public/images/
  avatar.png
  projects/
    planet-organic.jpg
    umamicart.jpg
    bombas.jpg
    caraway.jpg
    lead4you.jpg
```

## Skills UI behavior

- Top filter chips: `ALL`, `Languages`, `Frontend`, `Backend`, `Databases`, `AI`, `APIs`, `Cloud`, `Blockchain`
- Clicking a chip shows only skills in that category
- Each skill is a card with mark, category badge, proficiency `%`, and progress bar

## Commands

```bash
npm install
npm run dev       # local Vite
npm run build     # output → dist/
npm run preview   # preview production build
```

Requires **Node.js ≥ 18**.

## Do / don’t for agents

**Do**
- Keep changes scoped; prefer editing `portfolio.ts` for content
- Preserve the dark theme and readable contrast on project cards
- Keep Visit / GitHub / LinkedIn links opening in a new tab
- Match existing component patterns and CSS variables in `index.css`

**Don’t**
- Switch back to a light theme unless the user asks
- Put secrets (tokens, private keys) in the repo
- Commit `node_modules/` or `.env` files
- Invent email / resume links that were not provided

## Optional follow-ups (not required)

- Public email / resume PDF
- Real company names for older roles
- A real portrait photo to replace the branded avatar
- Contact form backend
- Deploy (Vercel config present: `vercel.json`)
