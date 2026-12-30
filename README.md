# Fullkit Driving School — one-page site

Recognition-engineered landing page for Fullkit Driving School, Ogudu, Lagos.
Vite + React + TypeScript + Tailwind v4. All editable content lives in
`src/data/business.ts` (look for `⚠️ CONTENT:` markers).

## Run

```bash
npm i
npm run dev      # http://localhost:5173
npm run build    # type-check + production build → dist/
```

Deploy: run `npm run build`, then drag the `dist/` folder onto **[Netlify Drop](https://app.netlify.com/drop)**.

## ⚠️ VERIFY before going live (owner-supplied facts)

- Phone **0802 105 6648** (Google) and alt **0806 840 5618** (FRSC) — confirm which is the real WhatsApp number, then set `whatsappNumber` in `src/data/business.ts` (`[WHATSAPP_NUMBER_CONFIRMATION]`).
- Google review count (49 at last check; snapshot earlier showed 48).
- Course fees `[COURSE_PRICE]`, durations `[COURSE_DURATION]`, manual/automatic `[MANUAL_OR_AUTOMATIC]`, schedule `[TRAINING_SCHEDULE]`.
- **550+ students claim — deliberately absent from the site until verified.**
- Real photos: hero, instructors `[INSTRUCTOR_PHOTOS]`, simulator `[SIMULATOR_PHOTOS]`, vehicle `[TRAINING_VEHICLE_PHOTOS]`. Never present stock photos as Fullkit.
- Genuine Google review excerpts verbatim into `testimonials.slots` (currently designed placeholders — no invented quotes anywhere).
- Remove `noindex` in `index.html` and add `url`/`image` to the JSON-LD once live.

## Pitch kit

See [`PITCH_KIT.md`](./PITCH_KIT.md) — WhatsApp/IG/email scripts, call script,
walk-in play, follow-ups, objection cards, offer and checklist.
