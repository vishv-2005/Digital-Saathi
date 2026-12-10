# Phase 4 engineering report

The Elderly portal includes the six mandatory smartphone tasks in guided and independent modes. Learners can change language mid-task, request spoken instructions, practise again and reset just their phone practice. Successful actions update a virtual phone. No device APIs, credentials or real network names are used.

## Repository and baseline

Work took place on `main` in `E:\Digital-Saathi`, initially clean at `357e192`, which includes the Phase 3 merge. The assessment suite passed 20/20, including translation parity, objective mappings and storage failures. The initial missing Vite binary was resolved by the user-approved installation from the existing lockfile. The Phase 3 production build and both Git whitespace checks passed. Historical browser results were not counted as current test executions.

## Implementation and traceability

Paths below are relative to `src/features/elderly/`. Each row maps to the actual controls and browser scenarios in the [browser observations](evidence/observations.json). Each task was completed in both modes in the browser.

| Requirement | Objective and completion condition | Implementation | Automated and browser evidence |
| --- | --- | --- | --- |
| CORE-001/002 | `phone-navigation` opens Settings, then returns Home by Home or Back | smartphone/engine.js, VirtualPhone.jsx | engine.test.js, A/B/H |
| CORE-003/004 | `enable-wifi` turns Wi-Fi on from its initial off state | engine.js, VirtualPhone.jsx | engine.test.js, C/H |
| CORE-005 | `connect-network` connects to the fictional Community network while Wi-Fi is on | same | engine.test.js, C/G/H |
| CORE-006 | `enable-mobile-data` enables data and updates status | same | engine.test.js, D/H |
| CORE-007 | `adjust-brightness` sets the preview within 60–80% | same | engine.test.js, E/H |
| CORE-008 | `enlarge-text` selects Large under Display and enlarges sample text | same | engine.test.js, F/H |
| CORE-009/010/011 | Guide, independent practice, hints, retry, correct feedback, exit | SmartphoneLearningSection.jsx, engine.js | engine.test.js, B–J |
| CORE-012 | Remember completions and reset independently | progress.js | progress.test.js, J/K/L |
| I18N-001/002/003 | English, Hindi, Gujarati with stable task and control IDs | copy.js | copy.test.js, I/N/Q |
| A11Y-001/002/003 | Keyboard controls, labels, Larger Text, focus and reduced motion | VirtualPhone.jsx, SmartphoneLearningSection.jsx, smartphone.css | copy.test.js, M/N/O |
| SAFE-001/002 | Use a fictional phone and fixed fictional networks | engine.js, VirtualPhone.jsx | engine.test.js and source inspection |
| QA-001/002/003/004 | Automated tests, browser evidence, production build, source scope | feature tests and portal integration | commands below, browser report and screenshots |

The engine separates screen history, connectivity and display state from the active task and its objective. Guidance recalculates from the learner's actual screen after detours. Learners can reach a goal by another valid path. The section loads separately on the Elderly route. It uses the existing language context and shared read-aloud component. A1/A2 and the smartphone fundamentals lesson have related content. Academic scores and training exposure still use their existing inputs.

The version 1 physical key is `digital_saathi_khj227_elderly_smartphone_progress_v1`. Only known task IDs are retained, divided into guided, independent and hint-assisted completions. The total counts unique tasks across categories. Read/write/quota errors leave practice available in memory. Failed removal warns that persisted records may return after refresh. The next successful completion replaces stale data after that failed reset. Refresh starts a new phone session.

## Files and verification

Tracked, unstaged changes are `ElderlyHero.jsx` (navigation) and `ElderlyPortal.jsx` (section order and lazy loading). New files under `smartphone/` are `SmartphoneLearningSection.jsx`, `VirtualPhone.jsx`, `smartphone.css`, `copy.js`, `engine.js`, `progress.js`, their three corresponding JS test files, and `docs/` with the plan, reports, machine observations and 15 PNGs. The package files and protected shared files have no changes.

- `node --test src/features/elderly/assessments/tests/*.test.js src/features/elderly/smartphone/*.test.js` ran 46 tests in 182.80 ms. All passed, zero skipped. Counts are 20 assessment, 18 engine, four persistence and four localization tests. These exercise pure utilities. Browser checks cover rendered React behavior.
- Recursive translation validation found 133 non-empty leaf strings in each language, no missing paths or empty entries. Native Hindi and Gujarati review remains open.
- `npm.cmd run build` exited 0 in both baseline and final runs. Vite reports 1.63 s / 1,648 modules before and 1.65 s / 1,655 modules after. Main JS grew from 627.21 to 628.72 kB (217.33 to 218.21 gzip). The phone adds 27.35 kB JS (11.07 gzip) and 4.38 kB CSS (1.35 gzip) in separate chunks. Total JS increased 28.86 kB (11.95 gzip). Existing main CSS is 43.18 kB (7.46 gzip). Vite retained the existing main chunk size warning. An overlapping build briefly encountered a locked output file; the final standalone build passed.
- Final scope checks used `git status --branch`, `git diff --stat`, `git diff --check`, `git diff --cached --check` and `git ls-files --others --exclude-standard`. Nothing staged. All changes are Elderly-owned.
- The engine regression reproduced an inaccessible next control after a navigation detour. Fixing the return path made the guided task recoverable. Storage review reproduced stale saved completions reappearing after failed deletion. The new reset-boundary regression passes.

## Remaining scope

P1 calls, notifications, volume, Bluetooth, airplane mode, direct lesson links and personalized recommendations are deferred. P2 is deferred. No change to the existing research protocol is proposed. Formal screen-reader evaluation, native-language review and faculty assessment validation remain outstanding. The documented shared speech behavior, home-page badge, legacy placeholder, narrow shared layout and existing bundle warning remain separate from smartphone task completion.

Suggested Git checkpoint: `feat(elderly): add accessible multilingual virtual smartphone learning simulator`.


## Gate decisions

**PASS for the Phase 4 P0 implementation.** G0 baseline and G1 architecture are VERIFIED against the initial build, assessment suite, scope and design ledger. G2 functionality and G3 reliability are VERIFIED by the engine, storage and browser tests. G4 is VERIFIED for the specified localization and accessibility scenarios. G5 is VERIFIED by Elderly and cross-portal regression checks. G6 is VERIFIED by the final production build, source scope and retained browser evidence. All mandatory task and QA rows above are VERIFIED within the documented coverage.

At 320 px with Larger Text, the page extended beyond the viewport. Across the 18 measured language/viewport cases, the smartphone section fit its available width with zero essential controls outside the section and no detected clipped control text. The narrow shared page issue remains open. Chrome testing did not evaluate real-device speech quality or formal assistive technology compliance.

The verified Phase 4 baseline is available for Phase 5 planning. Phase 5 has not started.

## Browser evidence

Chrome used an isolated local profile. Scenarios A–H verified portal entry, navigation, Wi-Fi, selection, data, brightness, sample text, wrong actions and independent completion at 1440 × 900 in English. I–L verified language changes, refresh, duplicate prevention, reset isolation and storage failures. M–O verified keyboard access, Larger Text and reduced motion. P exercised eight guides, all eleven practice scenarios/tasks, the practice quiz, assessment entry, help and existing progress reset. Q rendered all four routes in three languages. [Measured results and diagnostics](evidence/observations.json).

At 320 × 640 with Gujarati Larger Text the keyboard-focused slider was visible at y=515.5–563.5 below the navigation bar. Space, Escape, Shift+Tab and ArrowRight were exercised. Read-aloud passed each language's visible hint and locale to the browser speech API. Actual voice playback was not evaluated. After a simulated deletion failure, the next successful save contained only the newly completed task.

[Desktop](evidence/01-desktop.png) · [Mobile](evidence/02-mobile.png) · [Quick Settings](evidence/04-quick.png) · [Network selection](evidence/05-networks.png) · [Gujarati](evidence/13-gujarati.png) · [Storage warning](evidence/15-storage-warning.png).
