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
npm start
```

## Deploying

The app lives in the `my-portfolio1/` folder. On Vercel, import the repository and set the **Root Directory** to `my-portfolio1`.

## Resume PDF

The "Download Resume" buttons link to `public/Rajasekaran_Karthik_Resume.pdf`. To update it, edit `resume/resume.html`, then run `node resume/build-pdf.js` (needs Playwright).
