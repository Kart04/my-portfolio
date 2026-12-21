# Rajasekaran Karthik — Portfolio

Personal portfolio site built with [Next.js](https://nextjs.org) (App Router), TypeScript and Tailwind CSS.

## Pages

- **Home** – intro, contact button and social links
- **About** – background and skills overview
- **Skills** – hardware, software and other skills with proficiency bars
- **Projects** – project cards, each with its own details page (`/projects/[id]`)
- **Contact** – email, phone and LinkedIn

Project content lives in `src/data/projects.ts`; add an entry there (and its image in `public/projects/`) to add a project.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Building

```bash
npm run build
```

The site is exported as static files into `out/`.

## Deploying

The site is published to GitHub Pages at https://kart04.github.io/my-portfolio/ by `.github/workflows/deploy.yml`, which runs on every push to `main`. To check a build locally under the same path:

```bash
NEXT_PUBLIC_BASE_PATH=/my-portfolio npm run build
```

Any file in `public/` that is referenced directly (images, the resume PDF) should go through `asset()` from `src/lib/asset.ts` so it gets the `/my-portfolio` prefix.

## Resume PDF

The "Download Resume" buttons link to `public/Rajasekaran_Karthik_Resume.pdf`. To update it, edit `resume/resume.html`, then run `node resume/build-pdf.js` (needs Playwright).
