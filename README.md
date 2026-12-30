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
The prototype is split into one page per portal in `docs/prototype/`.

**Note: `index.html` is the PRA portal.** The live link opens `index.html`, so PRA (the agency portal) lives there. There is no `pra.html`.

| Portal | Page | Its screens (code) |
|---|---|---|
| **PRA (agency)** | **`index.html`** | **`js/pra.js`** |
| Naya Admin | `admin.html` | `js/admin.js` |
| Employer | `employer.html` | `js/employer.js` |
| OFW app | `ofw-app.html` | `js/ofw-app.js` |
| Worker App IND (branch `ind-worker-app`) | `worker-app-ind.html` | `js/worker-ind.js`, `worker-ind.css`, `img/ind/` |
| Insurer | `insurer.html` | `js/insurer.js` |
| Remittance partner | `remit.html` | `js/remit.js` |
| FPA | `fpa.html` | `js/fpa.js` |

Shared by every page:
- `style.css` – all styles
- `js/core.js` – demo state, helpers, seed data, engine, page shell
- `js/shared.js` – helpers and screens used by more than one portal
- `js/policies.js` – policy, premium and compliance screens (loaded by PRA, Naya Admin and Insurer)
- `js/actions.js` – click handlers and start-up (loaded last)

To find a screen: open the portal's `.js` file and search the function name given in the Jira ticket (e.g. `js/employer.js` → `empPayroll`).

All pages share one demo state in the browser, so a flow can move from one portal page to the next.
Live link: https://claude.ai/artifact/5HWtXyEfEYxcWv1Hb8XZa9

## Worker App IND (branch `ind-worker-app`)
Same app and top menu as PH, other settings. It reuses the PH worker app's components; `worker-ind.css` holds only the few pieces PH does not have.
- Content comes from the Naya Indonesia prototype (version of 29 Dec 2026).
- Built so far: Home, for 4 stages (finding a job, interview, getting ready, working overseas). Other buttons show "coming next".
- Demo date, Next payday, +1 day, +7 days, Guide and Reset are shared with PH.
