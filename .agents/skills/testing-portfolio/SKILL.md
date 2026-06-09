---
name: testing-portfolio
description: Test the A Asrul portfolio site end-to-end — design (SF Pro font, liquid-glass utilities) and interactive features (case-study expand/collapse, copy-email, hero counters, nav scroll-spy). Use when verifying portfolio UI or design changes.
---

# Testing the portfolio site

## Run it
- `npm run dev` then open `http://localhost:3000` (desktop Chrome).
- Pre-flight: `npx tsc --noEmit`, `npm run lint`, `npm run build` should all pass.

## IMPORTANT: dev server can serve stale CSS
After editing `src/app/globals.css` (e.g. glass utilities, design tokens), the Turbopack dev server may keep serving **stale CSS** — computed `backdrop-filter` can show old values or `none` even though the file on disk is correct. If computed styles don't match the source, this is likely the cause (not a code bug).

Fix: stop dev server, `rm -rf .next`, restart `npm run dev`, then hard-reload the browser (Ctrl+Shift+R). Re-check computed styles afterward.

## Verifying design claims objectively (don't eyeball only)
Use the browser console to read computed styles:
```js
const card = document.querySelector('article');           // .glass-card
const nav = document.querySelector('nav');                 // .glass
getComputedStyle(card).getPropertyValue('backdrop-filter'); // expect blur(22px) saturate(1.85)
getComputedStyle(nav).getPropertyValue('backdrop-filter');  // expect blur(18px) saturate(1.8)
getComputedStyle(document.body).fontFamily;                 // expect sfPro, "sfPro Fallback"
[...document.fonts].map(f => `${f.family} ${f.weight} ${f.status}`); // sfPro 400/500/600 loaded
```
Note: `getComputedStyle(el).webkitBackdropFilter` (camelCase) is often undefined — use `getPropertyValue('-webkit-backdrop-filter')`. Also `backdrop-filter: none` is a truthy string, so don't short-circuit with `||`.

## Golden-path interactive checks
- **Case study expand/collapse**: click "View case study" on a project card → panel shows Problem/Solution/Architecture/Outcomes, button becomes "Hide case study", `aria-expanded=true`; click again to collapse.
- **Copy email**: Contact section copy button → switches to green check + "Copied".
- **Hero counters**: settle on 3+ / 6 / 5 / 120+ (animate on view).
- **Nav scroll-spy**: active nav item renders as a glass pill and tracks the visible section on scroll/navigation.

## Caveats to call out
- Default pass is Chrome / desktop width only — note if responsive/cross-browser untested.
- `public/resume.pdf` is a placeholder.

## Devin Secrets Needed
None — the site runs locally with no auth or external services.
