# Personal website

A black-and-white personal site for job and internship applications, built
with Next.js and Tailwind CSS.

| Route          | Contents                                                     |
| -------------- | ------------------------------------------------------------ |
| `/`            | Introduction, summary table, profile, selected work, recognition, skills |
| `/resume`      | Résumé, laid out to print as one A4 page ("Print / Save as PDF") |
| `/projects`    | Project write-ups with links to their repositories           |
| `/photography` | Travel photographs grouped by location, with a full-screen viewer |

## Editing content

All text on the home, résumé and projects pages lives in
[`app/content.ts`](app/content.ts): profile, links, education, research,
leadership, honors, skills and projects. Change it there and every page
(including the printed résumé) updates.

Optional fields are hidden when empty:

- `profile.email`: adds an email row to the contact section and the résumé.
- `profile.resumePdf`: put a PDF in `public/` (e.g. `public/resume.pdf`) and
  set this to `"/resume.pdf"` to show a "Download PDF" button on the résumé.
- `period` on any résumé entry: dates such as `"2024 – Present"`.
- `year` on a project.

## Photographs

Photos live in `public/photography/`, described by
`public/photography/metadata.json`. The photo manager at
`/admin/photography` (local only, run `npm run dev`) uploads and deletes
photos and updates the metadata. It is excluded from Vercel deployments by
`.vercelignore`.

Place names stored in Japanese are shown in English through `PLACE_NAMES` in
[`app/photography/page.tsx`](app/photography/page.tsx). Add an entry there
when you upload photos from a new place.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

Fonts: Newsreader (headings), Inter (body) and IBM Plex Mono (labels), loaded
through `next/font`.
