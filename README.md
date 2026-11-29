# dorianrs.com

Personal site of Dorian Ridley-Smith, drawn as an as-built drawing set: a fixed sheet
border and title block (which is the navigation), experience as a ladder diagram, work
as numbered details, skills as schedules, and contact as an RFI form.

## Working on it

```bash
npm install
npm run dev
```

- **Copy lives in `lib/content.ts`.** Jobs, project details, schedules and links are all
  data; the page just lays them out.
- **Design tokens live at the top of `app/globals.css`**: paper, ink, red (markup),
  yellow (checked), three line weights and four typefaces. There is no CSS framework.
- **Screenshots** for client work go in `public/work/`, referenced from `lib/content.ts`.
  They render grayscale on the sheet and return to colour on hover.
- `public/resume.pdf` is what every résumé link points at.

Stack: Next.js (App Router, fully static), TypeScript, self-hosted fonts via Fontsource
(Barlow Condensed, Barlow Semi Condensed, DM Mono, Reenie Beanie), EmailJS for the form.
