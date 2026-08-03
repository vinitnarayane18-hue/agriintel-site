# AgriIntel — Marketing Site

React + Vite + Tailwind + Framer Motion. Built for Vercel deployment and
Meta WhatsApp Business verification.

## Before you deploy — replace these placeholders

Search the codebase for:

| Placeholder | Where | Replace with |
|---|---|---|
| `91XXXXXXXXXX` | `src/components/Nav.jsx`, `Hero.jsx`, `Footer.jsx` | Your real WhatsApp Business number |
| `support@agriintellect.site` | `src/components/Footer.jsx`, `Privacy.jsx` | Your real support email |

The Stats section (`src/components/Stats.jsx`) uses real numbers from the
CIB&RC fungicide database (947 records, 106+ crops, 9 sources) — update
these if the dataset changes.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Vercel auto-detects Vite — no config needed. Click Deploy.

Or via CLI:

```bash
npm i -g vercel
vercel
```

## Project structure

```
src/
  components/
    Nav.jsx           navigation bar
    Hero.jsx           headline + spray-safety demo panel
    Stats.jsx          animated stat counters
    AnimatedNumber.jsx  count-up animation helper
    Services.jsx        the 3 core services, in depth
    HowItWorks.jsx      4-step usage flow
    Architecture.jsx     3-layer fertilizer pipeline + tech stack
    WhoUses.jsx          farmers / krishi sevaks
    Privacy.jsx          DPDP Act-aligned privacy section
    Footer.jsx
  App.jsx
  main.jsx
  index.css
```

## Changelog — content audit fixes

- **Bug 1 (misleading "free" claim)** — Hero + Step 03 copy now say "ask free, pay for the full report" instead of implying some queries are free.
- **Bug 2 (stat accuracy)** — Stats now show 7,532 total registered entries and 947 fungicide-specific formulations as two distinct numbers, plus 300+ live-tracked mandis.
- **Bug 3 (UPI-only, not card/netbanking)** — Step 03 copy now says "Pay via UPI — PhonePe, GPay, Paytm" instead of implying card/netbanking support.
- **Bug 4 (wrong sample conversation)** — Architecture section now shows a correct, distinct sample chat per service; fertilizer's sample no longer asks for location (it never does — see `delivery.py`).
- **Equal service distribution** — "Under the hood" is now a tabbed, interactive 3-pipeline view (Weather / Mandi / Fertilizer), not fertilizer-only.
- **x402 reframed as core infrastructure** — new `X402Dev.jsx` section explains x402 is the foundation every endpoint runs on, not an optional add-on; Razorpay/UPI is the farmer-facing convenience layer on top of it.
- **Agrometeorological language** — Weather copy no longer says generic "weather," specifies agrometeorological data throughout.
- **Maharashtra scope note** — Added explicit "Maharashtra, for now" badge in hero + note above stats.

## ⚠️ Still open — code work, not site work (Bugs 5 & 6 from the audit)

These are **not** fixed by this site update — they require changes in `main.py` when you build it:

1. **Consent timing (DPDPA)** — `consent_log.py` should be called on a farmer's *first message*, before the orchestrator runs — not only after payment. The privacy page already promises this; the code needs to catch up before going live.
2. **"Delete my data" handler** — The privacy page promises this phrase works. No handler exists yet. Add a `DELETE_TRIGGERS` check in `main.py`'s message routing, before orchestrator, that clears the session and logs the deletion request.

Publishing the privacy page's current wording without these two behind it is a real DPDPA compliance gap — fix them in `main.py` before this site goes live for real users.
