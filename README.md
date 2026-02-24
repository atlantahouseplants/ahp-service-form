# AHP Service Form

A mobile-first web app for Atlanta Houseplants (AHP) service technicians to submit service completion reports after each plant care visit. Built with Vite + React, deployed to Vercel, and submits to a Make.com webhook.

---

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. In dev mode (no real webhook URL set), submissions are logged to the browser console and the success screen is shown normally.

---

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npx vercel --prod
```

When prompted:
- Set up and deploy → Yes
- Which scope → your account
- Link to existing project → No (first time)
- Project name → `ahp-service-form`
- Directory → `.` (current folder)
- Override settings → No (Vite is auto-detected)

Then in the [Vercel dashboard](https://vercel.com), go to **Project → Settings → Environment Variables** and add:

```
VITE_WEBHOOK_URL = https://hook.us1.make.com/YOUR_REAL_HOOK_ID
```

Redeploy after adding the env var.

### Option B — Vercel Dashboard (GitHub import)

1. Push this repo to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new) and import the `ahp-service-form` repository.
3. Vercel auto-detects Vite. No build settings needed.
4. Add the `VITE_WEBHOOK_URL` environment variable before deploying.
5. Click **Deploy**.

---

## Set the Webhook URL

In `.env` (local) or Vercel dashboard (production):

```
VITE_WEBHOOK_URL=https://hook.us1.make.com/YOUR_REAL_HOOK_ID
```

If the URL is missing or still set to the placeholder (`PLACEHOLDER`), the app runs in dev mode — submissions are console-logged only.

---

## Update the Client List

All clients are in one file:

```
src/data/clients.js
```

To add a client, append their name to the correct group array. To remove, delete the line. The groups are:
- `Commercial Accounts`
- `Residential Accounts`
- `Test`

> **Note:** Client names must match Google Drive folder names exactly, including any intentional misspellings (e.g., "Sweet Aurburn BBQ").

---

## Project Structure

```
ahp-service-form/
├── .env.example            # Env var template (committed)
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── vercel.json             # SPA rewrite config
├── README.md
├── public/
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Main form + all logic
    ├── data/
    │   └── clients.js      # Client list (edit here to add/remove clients)
    └── components/
        ├── PhotoUpload.jsx
        ├── Chip.jsx
        ├── Section.jsx
        └── SuccessScreen.jsx
```

---

## Tech Stack

- **Vite + React 18** — fast local dev, minimal config
- **DM Sans** — Google Fonts
- **Inline styles (CSS-in-JS)** — no separate CSS files or build pipeline needed
- **Vercel** — zero-config hosting
- **Make.com webhook** — receives form submissions as JSON
