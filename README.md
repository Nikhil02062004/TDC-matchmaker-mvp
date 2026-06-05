## TDC Matchmaker Dashboard MVP

A complete front-end MVP for the The Date Crew assignment:
- Login screen with sample credentials
- Customer list dashboard
- Detailed customer biodata view
- 60 opposite-gender dummy profiles per pool
- Gender-specific matching logic
- Ranked match scores and explanations
- Mock "Send Match" email intro
- Notes timeline and quick note capture

## Stack
- React + TypeScript
- Vite
- Plain CSS

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Sample login
- Username: `matchmaker@tdc`
- Password: `TDC@1234`

## Matching logic summary
- Male customers: prioritizes younger age, lower income, shorter height, shared children preference, and alignment on relocation/pets/religion/community.
- Female customers: prioritizes age balance, income stability, relocation compatibility, future-plan alignment, and values/community match.

## AI / automation note
This MVP uses deterministic ranking and generated intros so it can run without any backend key. In a live version, the intro modal can be swapped to OpenAI API output through a backend route.

## Deliverable note
The assignment asks for a live hosted link, GitHub repo, sample credentials, and a short write-up. This codebase is ready for deployment on Vercel or Netlify.
