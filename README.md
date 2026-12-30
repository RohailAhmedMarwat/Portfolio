# Portfolio: Rohail Ahmed

Run: `npm install` then `npm run dev`. Build: `npm run build` (output in `dist/`).

## Edit content (all in `src/data/`)
- `profile.js` name, copy, availability label, photo path. Put your photo at `public/profile.jpg` (initials show until then).
- `skills.js`, `services.js`, `process.js`, `experience.js` (add `period` / `duties` when ready), `socials.js` (set `url` to activate a link).
- Projects and videos: edit the lists near the middle of `src/chapters/index.jsx`.

## Connect the contact form
Open `src/services/contact.js`, set `ENDPOINT` (e.g. a Formspree URL) or replace the fetch with EmailJS. Until then the form honestly reports "not connected yet".

## GitHub and deploy
`git init && git add . && git commit -m "Folio"`, create a repo on GitHub, `git remote add origin <url> && git push -u origin main`.
Vercel or Netlify: import the repo, build command `npm run build`, output directory `dist`. Hash routing (`#/projects/<id>`) needs no rewrite rules.
