# Trident Admissions 2027–28 — Landing Page

Campaign landing page for Trident Group of Institutions, Bhubaneswar. All social-media and online
campaigns point here; it links out to **tat.ac.in**, **tact.ac.in**, **taps.ac.in** and **tsbs.ac.in**.

Built with Next.js (App Router) + TypeScript. Navy & Amber theme.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

Production: `npm run build && npm start` (or `NEXT_OUTPUT=standalone npm run build` for a self-contained server).

## Editing content

Everything on the page — numbers, programmes, recruiters, stories, FAQs, contact details, social links —
is in **`lib/content.ts`**. Values in `[BRACKETS]` are placeholders: replace them with official, verified
figures before going live (placement stats, scholarship slabs, student stories, hostel details).
Recruiter names were taken from third-party listings; confirm them with the T&P cell.

Images: put files in `public/images/` and set `src` on `gallery` items or `photo` on stories.
Colours: CSS variables at the top of `app/globals.css`.

## Enquiry form → leads

The form posts to `/api/enquiry`, which validates the lead and forwards it as JSON to `LEAD_WEBHOOK_URL`.
It also records campaign tracking: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`,
`gclid`, `fbclid`, landing URL and referrer.

**Google Sheet option:** follow the steps in `scripts/google-apps-script.gs`, then set `LEAD_WEBHOOK_URL`
and `LEAD_WEBHOOK_SECRET`. Without a webhook, leads are only written to the server log.

Use tagged links in campaigns, e.g.
`https://<your-domain>/?utm_source=instagram&utm_medium=paid&utm_campaign=admissions2027`

## Structure

```
app/layout.tsx          fonts, SEO metadata
app/page.tsx            page sections
app/globals.css         styles and colour variables
app/api/enquiry/        lead handler
components/             form, programme tabs, stories carousel, FAQ, icons
lib/content.ts          all editable content
scripts/                Google Apps Script lead receiver
```
