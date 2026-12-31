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

**Sign up and ID check are shared by PH and IND.** Same screens (`appScreen()` in `js/ofw-app.js`) and same functions (`js/actions.js`). Only the settings differ: `APP.PH` in `js/core.js`, `APP.ID` in `js/worker-ind.js` (languages, +63 / +62, ID name, consent box, texts). IND keeps its own demo accounts in `S.ind`.

- Shared name for the ID: **National ID**. PH shows "National ID number", IND shows "KTP number (NIK)".
- `indCheck()`: 16-digit NIK, birth date read from the NIK, under 18 stopped (account kept), 3 tries then Naya Admin, KTP used by another account blocked.
- Result screens: `kycRes()` in `js/ofw-app.js`.

## Worker App IND (branch `ind-worker-app`)
Same app and top menu as PH, other settings. It reuses the PH worker app's components; `worker-ind.css` holds only the few pieces PH does not have.
- Content comes from the Naya Indonesia prototype (version of 29 Dec 2026).
- Built so far: Home, for 4 stages (finding a job, interview, getting ready, working overseas). Other buttons show "coming next".
- Demo date, Next payday, +1 day, +7 days, Guide and Reset are shared with PH.

**IND Home changes with the worker's stage** (`indHome()` in `js/worker-ind.js`). No shortcut icon row and no Naya Learn (not built at this stage). Cards show only when she must do something (`indUnv`, `indInterview`, `indFirst`). `indMyJobs` shows only when one number is above 0. After she starts work, `indWorking` ("My work") takes its place.

**Profile page is one page for PH and IND** (`js/profile.js`). Menu `pfMenu()`, sub pages `pfScreen()`, account form `pfAcct()`. Country settings: `APP.PH` / `APP.ID` (`jobProfile`, `me()`, `work()`, `homeBanks`). Two accounts for every hired worker: Salary account (optional) and Send home account. The app does not track how the employer pays.

**Job profile** (`js/job-profile.js`, IND on, PH off): 5 steps in `jpSteps()`, pop-ups `jpPop()`, page in Profile `jpSummary()`. `jpDone(u)` = steps 1 to 4 filled and a photo added; only then she can apply. Lists (`JP_JOB`, `JP_SK`, ...) are samples until Naya sets the final pick lists.
