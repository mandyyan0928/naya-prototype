# Naya prototype

Clickable prototype for Naya PH (all portals in one file).

- **File:** `docs/prototype/naya.html`. Open it in a browser to click through.
- **Live version:** https://claude.ai/artifact/LA2t7pvMqEJUHSdBHzm4eE

## For developers

- Jira PM tickets point to the part of this file that matters, e.g. `addWorkerModal()`.
- Use it as the reference for **layout, states, messages and rules**.
- It is one plain HTML/JS file built for demos, **not** our real tech stack. Don't copy it as production code.
- "Sample" buttons and "Demo:" links are prototype-only. Don't build them.

## v3 (branch `sprint-3-salary-tracking`, Sprint 3 – Salary Tracking)
The prototype is split into one page per portal in `docs/prototype/`:
- `index.html` – PRA portal (the link opens here)
- `admin.html`, `employer.html`, `ofw-app.html`, `insurer.html`, `remit.html`, `fpa.html`
- `style.css` – all styles
- `js/core.js` – demo state, helpers, seed data, engine, page shell
- `js/shared.js` – helpers and screens used by more than one portal
- `js/<portal>.js` – screens for that portal (`policies.js` is shared by Insurer, Naya Admin and PRA)
- `js/actions.js` – click handlers and start-up (loaded last)

All pages share one demo state in the browser, so a flow can move from one portal page to the next.
Live link: https://claude.ai/artifact/5HWtXyEfEYxcWv1Hb8XZa9
