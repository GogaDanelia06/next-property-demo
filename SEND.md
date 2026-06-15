# How to send this to NEXT

Everything is built and verified. Here's exactly what to send and how to get there.

---

## What you're actually sending

1. **A live demo link** (the hook — this does 90% of the selling).
2. **A short email** (ready in `OUTREACH-EMAIL.md`).
3. **Your contact details** (phone, portfolio/LinkedIn) in the signature.
4. *(Only if they reply with interest)* the audit in `AUDIT.md`.

Don't attach a zip of code or a long document up front. One link + a few lines.

---

## Step 1 — Get a live link (~5–10 min)

The demo must be live on the internet before you email. Easiest path is **Vercel**:

1. Create a Git repo and push this folder:
   ```bash
   cd /Users/goga/next-property-demo
   git add -A && git commit -m "NEXT redesign demo"
   # create a private repo and push (GitHub CLI):
   gh repo create next-property-demo --private --source=. --push
   ```
2. Go to **vercel.com → Add New → Project**, import the repo. Vercel auto-detects
   Next.js — no config needed.
3. In the project's **Settings → Environment Variables**, add:
   - `ANTHROPIC_API_KEY` = your key from console.anthropic.com (enables the live AI assistant)
   - `NEXT_PUBLIC_SITE_URL` = your Vercel URL (e.g. `https://next-property-demo.vercel.app`) so canonical/SEO tags are correct
4. **Deploy.** You'll get a link like `https://next-property-demo.vercel.app`.
5. Open it, click **Ask NEXT AI**, and send one test message to confirm the live AI works.

> No API key? The site still works — the assistant runs in a smart demo mode. But
> add the key so the headline feature is fully live when they click.

---

## Step 2 — Pre-send checklist

- [ ] Live link opens fast and looks right on your phone (open it on mobile).
- [ ] AI assistant returns a real answer to "2-bed in Batumi under $150k".
- [ ] Paste the live link into `OUTREACH-EMAIL.md` where it says `[PASTE DEMO LINK]`.
- [ ] Fill in your name, phone, and portfolio/LinkedIn in the signature.
- [ ] Decide your target (see below).

---

## Step 3 — Who to send it to

`info@nextgroup.ge` usually routes to general sales, not the decision-maker. Higher hit-rate:

1. Find NEXT's **marketing / brand lead** on LinkedIn (company page: `linkedin.com/company/next-group-batumi`).
2. Send a short connection note + the demo link, or email them directly if you find it.
3. `info@nextgroup.ge` is a fine secondary send.

---

## Step 4 — Send the email

Use the copy in `OUTREACH-EMAIL.md`. Keep the first email short — the demo sells.
If no reply in ~5 days, send the one-line follow-up that's in that file.

---

## Honest reminders

- The project figures, copy and **photos are placeholders** (licensed stock). The
  footer says it's an unaffiliated concept. Swap in NEXT's real renders/data before
  any paid hand-off — see `README.md → Photos`.
- The AI uses **your** Anthropic key once deployed. Rate-limiting is built in, but
  keep an eye on usage if the demo gets popular.
