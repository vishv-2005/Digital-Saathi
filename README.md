# Digital Saathi — Project Constitution

**Official title:** Digital Saathi — Multilingual Digital Literacy and Cyber Safety Platform<br>
**Project code:** KHJ227<br>
**Tagline:** Learn Digitally. Live Safely. Grow Independently.

| Project detail | Information |
|---|---|
| University | Navrachana University, Vadodara |
| Program | KHOJ Winter School 2026–27 |
| Department | School of Engineering and Technology |
| Faculty mentor | Ms. Shraddha Doshi |
| Co-faculty mentor | Ms. Dhruvisha Panchal |
| Project duration | 7–17 December 2026 |
| Public exhibition | Second week of January 2027 |
| Repository | [vishv-2005/Digital-Saathi](https://github.com/vishv-2005/Digital-Saathi) |
| Team size | 23 students: 8 Elderly, 8 Kids, 7 Adults (proposed allocation; the former Women team now owns the Adults portal) |
| Languages | English (`en`), Hindi (`hi`, हिन्दी), Gujarati (`gu`, ગુજરાતી) |

> **Status and authority.** This README records the repository as inspected on 16 December 2026 and sets proposed collaboration rules for the project. The existing app and package files are the source of truth for current behavior and dependencies. Text marked **Proposed** is a target or process recommendation, not a claim that it is already implemented or configured. Confirm member names, GitHub handles, assignments, and exhibition details with the team and faculty before treating placeholders as final.

## Contents

- [Project purpose and academic alignment](#project-purpose-and-academic-alignment)
- [Current implementation](#current-implementation-verified)
- [Getting started](#getting-started)
- [Product scope and priorities](#product-scope-and-priorities)
- [Architecture and ownership](#architecture-and-ownership)
- [Team roster and responsibilities](#team-roster-and-responsibilities-proposed)
- [GitHub collaboration workflow](#github-collaboration-workflow-proposed)
- [Design system and accessibility](#design-system-and-accessibility)
- [Localization and speech](#localization-and-speech)
- [Lesson and quiz content contracts](#lesson-and-quiz-content-contracts)
- [Privacy and data handling](#privacy-and-data-handling)
- [Cyber safety content rules](#cyber-safety-content-rules)
- [Coding and AI-assisted development](#coding-and-ai-assisted-development)
- [Quality assurance and release readiness](#quality-assurance-and-release-readiness)
- [Exhibition preparation](#exhibition-preparation-proposed)
- [Decision log and project contacts](#decision-log-and-project-contacts)
- [Phase 10 - SMS Suraksha](#phase-10--sms-suraksha-sms-safety-checker)

## Project purpose and academic alignment

Digital Saathi is an interactive, accessible, multilingual learning platform intended to help people with limited digital knowledge use technology with more confidence and independence. It is more than an informational website: learners should be able to see examples, practise in safe simulations, understand mistakes, and try again.

The intended learning cycle is:

**Learn → Observe → Practise → Understand mistakes → Take a quiz → Improve**

Project objectives are to teach smartphone and internet basics; reduce language barriers; build cyber-safety awareness; teach safe digital payments; help learners recognize scams, fraud, and misinformation; support safe communication and privacy; introduce useful government and educational services; and evaluate learning through comparable baseline and follow-up assessments.

### Academic requirements versus proposed product scope

The project code and university program information above are supplied project details. The official KHJ227 abstract and approved academic rubric were not present in the inspected repository or supplied with this documentation task. Therefore, this README cannot claim exact alignment with the abstract or identify which features earn academic credit. The team must add the faculty-approved abstract/rubric to the project records and map each required outcome to a demonstrable feature before final evaluation.

Until then, treat the platform objectives above as the project brief, and treat the expanded portal scope, practice lab, confidence survey, certificate, and assessment plan below as **proposals**. Faculty directions and the approved abstract take precedence if a proposed item conflicts with them.

## Current implementation (verified)

Repository inventory at the time of inspection (abbreviated to the main paths):

```text
Digital-Saathi/
├── backend/                      Express API + PostgreSQL/pgvector
│   ├── src/{config,controllers,db,middleware,models,routes,services}
│   ├── tests/
│   ├── server.js
│   └── .env.example
├── deploy/                       Production Dockerfile, Caddyfile, deployment notes
├── docs/phase-10-sms-suraksha/    SMS Suraksha architecture, decisions, reports
├── public/
│   ├── images/{adults,elderly,home,kids,logo,women}/
│   ├── narration/
│   └── videos/
├── scripts/narration/            Speech and short-video rendering helpers
├── src/
│   ├── components/               Shared UI (Navbar, Footer, SpeechButton, ModuleGuide, ...)
│   ├── data/                     Kids lessons/quizzes, translations, articles, home and chatbot copy
│   ├── features/
│   │   ├── adults/               Adults topics and app-permission guide
│   │   ├── cyber-safety/         SMS Suraksha checker
│   │   ├── elderly/              Elderly portal and learning modules
│   │   ├── kids/                 Kids portal, games, videos and activity book
│   │   ├── lesson-videos/        Short video library
│   │   └── women/                Adults portal composition + shared Women/Adults screens
│   ├── hooks/                    Language, accessibility, progress, voice conversation
│   ├── pages/                    Admin, Adults, Elderly, Home, Kids, SmsSuraksha
│   ├── services/                 API client
│   ├── styles/                   Shared CSS
│   ├── utils/                    Storage, speech, narration, video progress
│   ├── App.jsx
│   └── main.jsx
├── compose.production.yaml       Production web + API + database stack
├── docker-compose.yml            Local PostgreSQL + pgvector
├── index.html
├── package.json / package-lock.json
├── README.md
└── vite.config.js
```

### What exists and what remains proposed

| Area | Verified current state (16 December 2026) |
|---|---|
| App and routes | React 18 + React Router 7 using `BrowserRouter`. Routes: `/`, `/kids`, `/adults`, `/elderly`, `/cyber-safety/message-checker`, and `/admin/knowledge`. `/women` redirects to `/adults`; `/cyber-safety/sms-checker` redirects to `/cyber-safety/message-checker`; unknown routes redirect home. |
| Kids | Implemented portal: lessons, games, scam simulator, quizzes, progress, help, AI assistant, activity book, video learning, government services, practice centre, and knowledge admin. |
| Adults | Implemented portal at `/adults` (formerly `/women`): home dashboard, written topics and practice scenarios, short video library with Women/Men audience filters, app-permission guide, government services, emergency help, progress, and read-aloud in English, Hindi, and Gujarati. `/women` redirects here for old links. |
| Women | No standalone Women portal remains. The `/women` route redirects to `/adults`; the Adults portal composition and several reusable screens still live under `src/features/women/` (`AdultsPortal.jsx`, `WomenLearn.jsx`, `WomenPractice.jsx`, `WomenProgress.jsx`, and the services view). `WomenDashboard.jsx` and `WomenPlaceholder.jsx` are no longer imported. |
| Elderly | Implemented portal: guided lessons, practice lab, smartphone learning, payment learning, cyber-safety dashboard, safety checkup, government services, family safety, video lessons, community workshops/volunteer toolkit, assessments/quiz/report, and help-now. |
| SMS Suraksha | Client-side SMS scam checker at `/cyber-safety/message-checker` (`src/features/cyber-safety/sms-checker/`), linked from Home, the Elderly cyber-safety dashboard, and the Kids practice centre. Messages are analysed in the browser and never stored or sent to the backend. |
| Admin | `/admin/knowledge` requires an admin API key and manages AI knowledge content through the backend. |
| Localization | Shared UI uses `LanguageProvider`/`useLanguage()` with `src/data/translations.js` plus `homeCopy`, `chatbotCopy`, and `emergencyHelp`. Feature-local catalogs include `kidsTranslations.js`, `women/i18n/`, Elderly translation packs, SMS translations, and `adultPaths.js`. English fallback is defensive only. |
| Text to speech | `src/utils/speech.js` plays recordings indexed in `narrationIndex.json` and falls back to browser voices. The backend can also render spoken chatbot replies when local TTS models are configured. |
| Accessibility preference | `useAccessibility` stores text size, high contrast, and simplified navigation, applies the document classes, and `AccessibilityToolbar` provides the UI. |
| Progress | `useProgress` stores Kids progress; `useWomenProgress` stores Adults progress (`women_progress`); `useElderlyProgress` and Elderly sub-features store their own keys; `videoProgressStore` tracks video positions. |
| Persistence | `src/utils/storage.js` prefixes keys with `digital_saathi_khj227_`, JSON encodes values, and catches storage errors. Keys include `language`, `text_size`, `large_text`, `high_contrast`, `simplified_nav`, `kids_progress`, `women_progress`, `elderly_progress`, and Elderly feature keys. |
| Styling | Shared CSS lives in `src/styles/`; feature styles are scoped in each feature (for example `features/women/women.css`, `features/elderly/elderly.css`, `features/kids/activityBook.css`, and the SMS checker CSS). |
| Tooling | The frontend `package.json` defines `dev`, `build`, and `preview`; no test, lint, or format script is defined, though `node --test` suites exist across features. `backend/package.json` defines `start`, `dev`, `test`, and `migrate`. |
| Backend | `backend/` is an Express API with PostgreSQL/pgvector (`backend/src/db`), plus content, AI/RAG, progress, achievements, and admin routes. It runs in in-memory mode when `DATABASE_URL` is unset. There are no end-user accounts; admin/reviewer access uses API keys. |
| Deployment assets | `deploy/` contains a production Dockerfile and Caddyfile; `compose.production.yaml` and `docker-compose.yml` describe the production stack and the local Postgres. No public deployment URL is documented in the repository. |
| Repository support files | `docs/` (SMS Suraksha records), `deploy/`, `backend/`, `scripts/`, `.dockerignore`, and the Compose files exist. `.github/` is still absent. |

This inventory is a snapshot, not an assertion that every listed behavior has been independently tested. Update this section in the same pull request whenever architecture or implementation materially changes.

### Current package baseline

`package.json` and the lockfile currently specify React / React DOM `^18.3.1`, Vite `^7.3.8`, `@vitejs/plugin-react` `^4.3.4`, React Router DOM `^7.18.7`, Lucide React `^0.468.0`, React Markdown `^10.1.0`, and Remark GFM `^4.0.1`. JavaScript and JSX are used. The frontend package scripts are:

| Command | Current purpose |
|---|---|
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build using Vite. |
| `npm run preview` | Preview a previously created Vite build locally. |

The lockfile is authoritative for resolved package versions. Keep `package.json` and `package-lock.json` in sync for approved dependency changes.

**Node version:** Vite 7 requires Node.js 20.19+ or 22.12+ ([Vite guide](https://vite.dev/guide/)). The production Dockerfile uses `node:24-bookworm-slim`; for local development use Node.js 22 LTS or newer with npm 10+. `package.json` currently has no `engines` field or Node version file, so this is a recommendation, not an enforced constraint. Do not silently add a runtime constraint as part of a feature PR.

## Getting started

### Prerequisites

- Git.
- Node.js and npm. Recommended: Node.js 22 LTS or newer with npm 10; Vite 7 requires Node.js 20.19+ or 22.12+. See the compatibility note above.
- A current browser with JavaScript enabled. Speech voices vary by browser, operating system, and installed language packs.
- Optional: Docker Desktop (or another Compose provider) and PostgreSQL with pgvector to run the backend with a database.

### Clone and run

These commands work in PowerShell, Windows Command Prompt, macOS Terminal, and Linux shells. `cd Digital-Saathi` enters the folder created by `git clone`; no contributor-specific absolute path is needed.

```sh
git clone https://github.com/vishv-2005/Digital-Saathi.git
cd Digital-Saathi
npm ci
npm run dev
```

Open the local URL printed by Vite (commonly `http://localhost:5173`). Stop the server with `Ctrl+C` in its terminal. `npm ci` installs the exact lockfile dependency tree and is preferred for a clean setup.

To create and locally preview the production build:

```sh
npm run build
npm run preview
```

### Run the backend (optional)

The API is only needed for AI/knowledge, admin content, and server-side progress features. The frontend works without it.

```sh
docker compose up -d            # PostgreSQL + pgvector on port 5433
cd backend
npm ci
cp .env.example .env           # Windows PowerShell: Copy-Item .env.example .env
npm run dev                    # or: npm start
```

Set `DATABASE_URL` in `backend/.env` (the example shows the local Compose URL) and generate `ADMIN_API_KEY`/`REVIEWER_API_KEY`. The server verifies pgvector and runs the SQL migrations on startup; `npm run migrate` runs them manually. Leave `TTS_MODELS`/`TTS_PYTHON` unset unless local speech models are installed. `src/services/api.js` reads `VITE_API_BASE_URL` and defaults to `http://localhost:5000/api` in development.

No public deployment URL is documented in the repository. Production assets for a single-server Docker/Caddy deployment, including PostgreSQL with pgvector, are described in `deploy/README.md` and `compose.production.yaml`. Do not publish a guessed URL.

## Product scope and priorities

The project has one application with three audience portals. A portal is a learning pathway, not an eligibility gate: people may use any portal regardless of age or gender. Content must be respectful, practical, and appropriate to its audience.

### Kids portal — `/kids`

**Objective:** support safe, responsible, confident digital habits. Preserve the existing portal and extend it within its current feature boundary.

| MVP (existing work to preserve, then refine) | Optional additions after MVP review |
|---|---|
| Computer/smartphone and internet basics; safe searching; passwords; personal information/privacy; cyberbullying and stranger safety; misinformation; responsible use; trusted-adult help. | Additional age-appropriate scenarios, captions/transcripts, more practice scenarios, optional non-competitive badges. |
| Existing lessons, Real or Fake, Password Builder, Safe or Unsafe, Cyber Safety Challenge, Spot the Scam, quizzes, progress, help flow, AI learning assistant, activity book, short video lessons, and government services. | Additional game modes only when they teach a clear objective and can be maintained in all three languages. |

Do not add public leaderboards, addictive reward loops, real chat, or collection of identifying information about children. Stars and badges must remain low-pressure learning feedback.

### Elderly portal — `/elderly`

**Objective:** help senior citizens use essential digital services independently and safely. The portal is implemented.

| Current (verified) | Optional enhancements |
|---|---|
| Guided lessons; practice lab; smartphone learning; UPI/payment learning; cyber-safety dashboard; safety checkup; government services; family safety; video lessons; community workshops and volunteer toolkit; assessments, quiz and report; emergency help now. | More service walkthroughs, extra simulator variations, printable large-type takeaways. |
| Large, readable text; simple step-by-step language; clear navigation; read-aloud where available; no mandatory time limits. | User-selectable pace and additional device illustrations. |

### Adults portal — `/adults`

**Objective:** support digital confidence and everyday online safety for adults, with topic suggestions for Women and Men audiences. The portal is implemented, and `/women` redirects to `/adults`.

| Current (verified) | Optional enhancements |
|---|---|
| Dashboard; written lessons and practice scenarios (scams, harassment, deepfakes, shopping refunds, surveillance, privacy, lottery, insurance impersonation, payment fraud, job scams); short video library with Women/Men filters; app-permission guide; government services; emergency help; local progress; read-aloud in English, Hindi, and Gujarati. | More service walkthroughs, additional privacy scenarios, and business-safety planning. |

Do not use stereotypes or infer a user's interests from their gender. The Women/Men filters only suggest topics; any learner may open any lesson.

### Shared Digital Practice Lab (proposed)

Practice engines already exist in several portals (SMS Suraksha, the Kids games and scam simulator, the Adults scenarios and permission guide, and the Elderly UPI/WhatsApp/scam simulators and smartphone practice). Build and reuse common practice engines for UPI/payment safety, QR awareness, OTP fraud, WhatsApp communication, password habits, online shopping, fake jobs, suspicious messages, government-service navigation, smartphone settings, and phishing awareness. Portals may provide audience-appropriate framing, but should reuse approved common simulator logic instead of creating incompatible copies.

Every simulator must:

- Display **Practice Mode** clearly and use fictional people, organizations, accounts, messages, and transaction values.
- Never connect to a payment gateway, make a real transaction, create a usable payment QR, or request a real UPI PIN, OTP, Aadhaar number, password, or banking credential.
- Explain why a choice is safe or unsafe, allow unlimited retries, and offer clear restart and exit controls.
- Be available in English, Hindi, and Gujarati, and support keyboard and mobile interaction.
- Avoid live scam links and realistic credential-capture flows.

## Architecture and ownership

### Existing architecture

`src/App.jsx` owns the router and app-wide providers. `src/pages/` contains route-level composition for Home, Kids, Adults, Elderly, SMS Suraksha, and Admin. `src/features/` contains audience and domain features: `kids/`, `adults/` (topics and permission guide), `women/` (the Adults portal shell plus shared Adults/Women screens), `elderly/`, `cyber-safety/sms-checker/`, and `lesson-videos/`. Shared code lives in `src/components/`, `src/hooks/`, `src/data/`, `src/services/`, `src/utils/`, and `src/styles/`. `public/` holds images, narration, and videos. `backend/` is the Express + PostgreSQL API, and `deploy/` holds the production Docker/Caddy assets.

### Proposed architecture direction

Extend current directories in place. Do not create a duplicate `features`, `translations`, `assets`, `context`, or `tests` folder when an equivalent already exists. In particular, translations currently live at `src/data/translations.js`; any move requires an approved migration, not a second competing translation catalog.

Proposed target shape, showing the existing paths to extend and explicitly labeling new locations:

```text
Digital-Saathi/
├── public/                            # images, narration and videos
├── backend/                           # Express API, PostgreSQL/pgvector schema and services
├── deploy/                            # production Dockerfile, Caddyfile and deployment notes
├── docs/                              # SMS Suraksha records; a decision log is still proposed
├── src/
│   ├── components/                    # shared UI
│   ├── features/
│   │   ├── kids/                      # Kids portal
│   │   ├── adults/                    # Adults topics and permission guide
│   │   ├── women/                     # Adults portal shell + shared Adults/Women screens
│   │   ├── elderly/                   # Elderly portal
│   │   ├── cyber-safety/              # SMS Suraksha
│   │   ├── lesson-videos/             # Short video library
│   │   └── practice-lab/              # proposed reusable simulator logic, if approved
│   ├── pages/                         # route compositions
│   ├── data/                          # Kids lessons, quizzes, games, translations
│   ├── hooks/                         # language, accessibility, progress, voice
│   ├── services/                      # API client
│   ├── utils/                         # storage, speech and narration helpers
│   └── styles/                        # shared CSS
├── tests/                             # proposed, only after test tooling/ownership is agreed
├── .github/                           # proposed templates, CODEOWNERS, workflow rules
├── package.json / package-lock.json
├── compose.production.yaml / docker-compose.yml
├── vite.config.js
└── README.md
```

Do not create `src/assets/` merely to match a template: static images are already organized under `public/images/`. The proposed practice-lab folder would hold shared simulation behavior, not a new route or a fourth audience portal; each audience feature may consume the reusable behavior through an agreed interface.

```mermaid
flowchart TD
  User[Visitor] --> Router[src/App.jsx · React Router]
  Router --> Home[src/pages/Home.jsx]
  Router --> KidsPage[src/pages/Kids.jsx]
  Router --> AdultsPage["src/pages/Adults.jsx<br/>/women redirects here"]
  Router --> ElderlyPage[src/pages/Elderly.jsx]
  Router --> SmsPage["src/pages/SmsSuraksha.jsx<br/>/cyber-safety/message-checker"]
  Router --> AdminPage["src/pages/Admin.jsx<br/>/admin/knowledge"]
  KidsPage --> KidsFeatures[src/features/kids/ · implemented]
  AdultsPage --> AdultsPortal[src/features/women/AdultsPortal.jsx]
  AdultsPortal --> AdultFeatures[src/features/adults/ · topics and permission guide]
  AdultsPortal --> WomenScreens[src/features/women/ · shared Adults/Women screens]
  ElderlyPage --> ElderlyFeatures[src/features/elderly/ · implemented]
  SmsPage --> SmsEngine[src/features/cyber-safety/sms-checker/ · client-side]
  AdminPage --> Api[backend/ · Express API]
  KidsFeatures --> Shared[src/components/ · shared UI]
  AdultFeatures --> Shared
  WomenScreens --> Shared
  ElderlyFeatures --> Shared
  Shared --> Language[src/hooks/useLanguage.js + src/data/translations.js]
  Shared --> Progress[src/hooks/useProgress.js · Kids]
  Shared --> Storage[src/utils/storage.js · localStorage]
  Shared --> Speech[src/utils/speech.js · recorded narration and browser fallback]
  Content[src/data/ · lessons, quizzes, games] --> KidsFeatures
  Api --> Db[(PostgreSQL + pgvector)]
```

| Existing path | Purpose and current owner | Change rule |
|---|---|---|
| `src/features/kids/` | Kids portal UI and activities; Kids Team. | Kids Team may own scoped work here; preserve current functionality and coordinate shared API needs. |
| `src/features/elderly/` | Elderly portal; Elderly Team. | Team-owned feature scope after issue assignment. |
| `src/features/adults/` | Adults topics and app-permission guide; Adults Team. | Team-owned feature scope after issue assignment. |
| `src/features/women/` | Adults portal composition and shared Adults/Women screens (legacy folder name); Adults Team. | Protected while `/women` redirects to `/adults`; coordinate with the Adults lead. |
| `src/features/cyber-safety/` | SMS Suraksha checker engine and UI. | Keep analysis client-side; never transmit or store real SMS content. |
| `src/features/practice-lab/` | **Proposed** reusable simulator engines shared by portals. | Integration coordinator owns the interface; affected portal leads review behavior and content requirements. Create only after a shared issue approves its scope. |
| `src/pages/` | Route-level page composition; shared integration. | Protected: changes require issue and integration review. Keep audience UI inside that audience's feature directory where practical. |
| `src/components/` | Shared reusable presentation components. | Protected: component API changes require issue, affected team-lead review, migration notes, and isolated PR. |
| `src/hooks/` | Shared language, accessibility, progress and voice state. | Protected; coordinate all consumers before changing behavior or stored data. |
| `src/services/` | API client and shared request helpers. | Protected; coordinate with the backend maintainer before changing contracts. |
| `src/data/translations.js` (and other shared catalogs) | Shared UI string catalogs. | Release-critical; every language must stay structurally equivalent. |
| `src/data/lessons.js`, `quizzes.js`, `games.js` | Kids learning data. | Shared today; new audience data should be clearly segmented and approved. A future feature-local data file may be proposed if it avoids disrupting existing imports. |
| `src/utils/` | Shared storage, speech and narration helpers. | Protected; preserve storage keys and graceful failure behavior. |
| `src/styles/` | Global stylesheets. | Global sheets are protected. Feature styling must be scoped and must not override unrelated screens. |
| `public/images/`, `public/narration/`, `public/videos/` | Static media assets; organize within audience folders. | Keep filenames descriptive, optimize assets, provide appropriate alt text in UI. |
| `backend/` | Express API, PostgreSQL schema and AI/knowledge services; backend maintainer. | Protected: schema or API changes need an issue, migration notes and review. |
| `deploy/`, `compose.production.yaml`, `docker-compose.yml` | Deployment and container configuration; designated maintainer. | Maintainer-only; require written rationale and a compatibility note. |
| `src/App.jsx`, `src/main.jsx`, `index.html` | App bootstrap, providers, routing, document shell. | Protected; integration lead/maintainer approval required. |
| `package.json`, `package-lock.json`, `vite.config.js` | Dependencies and build configuration. | Maintainer-only changes by reviewed, isolated PR with rationale. |
| `docs/` | Existing SMS Suraksha records; a decision log is still proposed. | Add records through reviewed PRs; do not rewrite history. |
| `tests/`, `.github/` | **Proposed** locations for shared test assets and GitHub templates/rules. | Create only through an approved issue; these directories do not currently exist. |

**Feature registration:** the current route table is in `src/App.jsx`, and the current audience page components are in `src/pages/`. New portal sections should be composed by that portal's page, using the existing route. Add or change top-level routes only through a shared integration issue. Shared functionality belongs in an approved shared component or utility; never import another team's private feature component directly.

### Ownership rules

1. Teams work only in their assigned audience feature directory and issue-approved associated content/assets.
2. Do not edit another team's feature directory without that team's explicit agreement and a recorded issue.
3. Shared components, routing, global styles, localization, accessibility, entry points, package files, Vite, and deployment settings are protected.
4. A shared change requires a GitHub issue, an isolated PR, and review by the affected team lead(s) plus the platform integration coordinator/maintainer.
5. Do not delete existing features, rename/move shared files, change shared APIs, or run repository-wide formatting without approval and migration instructions.
6. Every task has exactly one primary owner. Team-specific CSS must be scoped to its own feature.
7. Check for existing work and reuse shared components before creating new equivalents.

### File ownership matrix

| Area | Primary owner | Required reviewers |
|---|---|---|
| `src/features/kids/**` | Kids Team | Kids lead; shared reviewer if a shared API is affected |
| `src/features/elderly/**` | Elderly Team | Elderly lead; shared reviewer if a shared API is affected |
| `src/features/adults/**` | Adults Team | Adults lead; shared reviewer if a shared API is affected |
| `src/features/women/**` | Adults Team (shared screens) | Adults lead; shared reviewer if a shared API is affected |
| `src/features/cyber-safety/**` | SMS Suraksha owner | SMS Suraksha lead; privacy reviewer |
| `backend/**`, `deploy/**`, Compose files | Backend/deployment maintainer | All team leads; written rationale and compatibility note |
| `src/data/**` | Relevant content owner + integration coordinator | Affected portal lead; localization reviewer for translated data |
| `src/components/**`, `src/hooks/**`, `src/utils/**` | Platform integration coordinator / designated maintainer | All affected team leads |
| `src/pages/**`, `src/App.jsx`, `src/main.jsx`, `index.html` | Platform integration coordinator | Affected team leads |
| `src/styles/**` | Relevant feature owner for scoped styles; maintainer for global styles | Affected team lead; accessibility reviewer where applicable |
| `public/images/<audience>/**` | Relevant team | Content/accessibility reviewer |
| package/build/deployment files | Designated repository maintainer | All team leads; written rationale and compatibility note |
| `README.md`, proposed `docs/**`, proposed `.github/**` | Documentation owner or integration coordinator | Team leads for policy changes |

### Proposed CODEOWNERS

No `.github/CODEOWNERS` file is present in the inspected repository. Once real GitHub usernames and repository ownership are confirmed, maintainers may add a file such as:

```text
# Proposed template: replace placeholders with actual GitHub usernames.
/src/features/kids/                 @<kids-lead>
/src/features/elderly/              @<elderly-lead>
/src/features/adults/               @<adults-lead>
/src/features/women/                @<adults-lead>
/src/features/cyber-safety/         @<sms-suraksha-lead>
/backend/                           @<backend-maintainer>
/deploy/                            @<backend-maintainer>
/src/components/                     @<integration-lead>
/src/hooks/                           @<integration-lead>
/src/utils/                           @<integration-lead>
/src/pages/                           @<integration-lead>
/src/App.jsx                          @<integration-lead>
/src/main.jsx                         @<integration-lead>
/src/data/                            @<integration-lead>
/src/styles/                          @<integration-lead>
/package.json                         @<repository-maintainer>
/package-lock.json                    @<repository-maintainer>
/vite.config.js                       @<repository-maintainer>
/README.md                            @<integration-lead>
```

CODEOWNERS identifies requested reviewers and can participate in GitHub review routing. By itself, it does **not** prevent a push or merge. Maintainers must configure branch protection/rulesets and required reviews where available. If those controls are unavailable, follow the manual maintainer-controlled process below.

## Team roster and responsibilities (proposed)

All names and usernames are intentionally blank. One existing team leader (E01, K01, or A01) should be selected as integration coordinator; do not create a separate member. Each member should have one primary issue at a time unless the team lead records otherwise.

| ID | Team | Student name | GitHub username | Proposed responsibility | Assigned feature | Issue | Status | Reviewer |
|---|---|---|---|---|---|---|---|---|
| E01 | Elderly | `[confirm]` | `[@username]` | Team lead; coordination; integration coordinator if selected | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| E02 | Elderly | `[confirm]` | `[@username]` | Frontend developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| E03 | Elderly | `[confirm]` | `[@username]` | Frontend developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| E04 | Elderly | `[confirm]` | `[@username]` | Simulator developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| E05 | Elderly | `[confirm]` | `[@username]` | Simulator developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| E06 | Elderly | `[confirm]` | `[@username]` | Research and content | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| E07 | Elderly | `[confirm]` | `[@username]` | Translation and accessibility | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| E08 | Elderly | `[confirm]` | `[@username]` | QA and documentation | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| K01 | Kids | `[confirm]` | `[@username]` | Team lead; coordination; integration coordinator if selected | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| K02 | Kids | `[confirm]` | `[@username]` | Frontend developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| K03 | Kids | `[confirm]` | `[@username]` | Frontend developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| K04 | Kids | `[confirm]` | `[@username]` | Games and simulator developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| K05 | Kids | `[confirm]` | `[@username]` | Games and simulator developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| K06 | Kids | `[confirm]` | `[@username]` | Research and content | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| K07 | Kids | `[confirm]` | `[@username]` | Translation and accessibility | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| K08 | Kids | `[confirm]` | `[@username]` | QA and documentation | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| A01 | Adults | `[confirm]` | `[@username]` | Team lead; coordination; integration coordinator if selected | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| A02 | Adults | `[confirm]` | `[@username]` | Frontend developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| A03 | Adults | `[confirm]` | `[@username]` | Frontend developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| A04 | Adults | `[confirm]` | `[@username]` | Simulator developer | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| A05 | Adults | `[confirm]` | `[@username]` | Research and content | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| A06 | Adults | `[confirm]` | `[@username]` | Translation and accessibility | `[feature]` | `[#]` | `[status]` | `[reviewer]` |
| A07 | Adults | `[confirm]` | `[@username]` | QA and documentation | `[feature]` | `[#]` | `[status]` | `[reviewer]` |

**How technical and non-technical members work together:** research/content owners prepare plain-language lesson drafts, scenarios, sources, and answer rationales in the agreed data format. Translation/accessibility owners review language equivalence, terminology, readability, and interaction needs. Developers implement the approved content and controls. QA/documentation owners verify acceptance criteria, record issues and evidence, and update relevant docs. Pair on unfamiliar code; the issue owner remains accountable for coordinating the whole change.

## GitHub collaboration workflow (proposed)

The following is a recommended workflow, **not a statement about configured branches or protections**. At inspection on 16 December 2026, the checked-out branch was `main`; remote branches included `main`, `women`, `kids`, `Elderly`, `UIUX`, and `chat-bot`; no `develop` branch was listed. Maintainers must create `develop` and protections before asking students to use the branch commands below.

```text
main
└── develop
    ├── feature/kids/issue-12-password-game
    ├── feature/elderly/issue-13-upi-simulator
    ├── feature/adults/issue-14-shopping-safety
    ├── feature/shared/issue-15-language-switcher
    ├── fix/elderly/issue-16-navigation
    └── docs/issue-17-readme
```

- `main`: reviewed, stable, exhibition-ready releases.
- `develop`: integration branch for completed and reviewed work.
- `feature/<team>/issue-<number>-<short-name>`: one feature task.
- `fix/<team>/issue-<number>-<short-name>`: one bug fix.
- `docs/issue-<number>-<short-name>`: documentation-only work.

### Repository rules

- Do not commit directly to `main` or `develop`; open pull requests.
- Each branch serves one issue; do not share a branch for unrelated tasks.
- Do not force-push shared branches or rebase a branch others are using without explicit coordination.
- Do not commit `node_modules`, secrets/API keys, personal machine configuration, or identifiable survey data.
- Do not merge unreviewed code. Resolve review conversations and satisfy required checks before merge.
- Do not change `package-lock.json` without a legitimate, approved dependency change.
- Do not accept every “current” or “incoming” conflict hunk blindly. Understand both sides and verify the final result with the owners.
- Avoid destructive Git commands unless you understand exactly what they discard. Ask the maintainer when unsure.
- Keep each PR focused and list changed files, verification performed, limitations, and linked issue.

Maintainers should enable branch protection/rulesets on `main` and `develop` where available: disallow direct pushes and force pushes; require PRs, at least one approval (and owner review for protected paths), passing configured checks, and resolution of review conversations. Release PRs from `develop` to `main` need maintainer review. If GitHub controls are unavailable, a maintainer must manually inspect and approve every PR, track approvals in the PR, and perform the merge; contributors must not merge their own changes.

### Beginner command guide

Clone and install once:

```sh
git clone https://github.com/vishv-2005/Digital-Saathi.git
cd Digital-Saathi
npm ci
npm run dev
```

After maintainers have created `develop`, begin a task from its latest copy:

```sh
git switch develop
git pull --ff-only origin develop
git switch -c feature/elderly/issue-13-upi-simulator
```

`switch` changes branches; `pull --ff-only` updates without creating an unexpected merge commit; `-c` creates your new branch. Use your actual team and issue in the branch name.

Before committing, inspect your work:

```sh
git status
git diff
```

Stage only files belonging to your issue, inspect the staged patch, and commit one logical change:

```sh
git add <specific-file-path>
git diff --cached
git commit -m "feat(elderly): add UPI practice simulator"
```

Before synchronizing with `develop`, ensure your work is committed or safely saved and that you understand the result of any uncommitted changes. Then update your feature branch:

```sh
git fetch origin
git merge origin/develop
```

If conflicts appear, open each conflicted file, compare both versions, and edit the final intended content. Remove conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`), then inspect `git diff`, ask the affected owner to review uncertain behavior, and commit the resolution. To stop an unfinished merge and return to the pre-merge state, use:

```sh
git merge --abort
```

Publish your branch:

```sh
git push -u origin feature/elderly/issue-13-upi-simulator
```

On GitHub, open a pull request from your feature branch **into `develop`**, link the issue, summarize the change, list manual checks/commands actually run, note limitations, request the required team/shared reviewers, and respond to all comments. Do not merge until approvals, checks, and review conversations are complete. A release PR from `develop` to `main` is maintainer-controlled.

### Commit message convention

Use Conventional Commit style: `<type>(<scope>): <short action>`. Examples:

```text
feat(kids): add password challenge
feat(elderly): add smartphone simulator
feat(adults): add shopping safety lesson
fix(shared): resolve language switching error
style(elderly): improve button spacing
docs: update contribution guidelines
test(adults): add quiz validation tests
refactor(shared): simplify quiz component
```

`feat` adds behavior; `fix` corrects a defect; `docs` changes documentation; `style` changes presentation without behavior; `refactor` restructures without intended behavior change; `test` adds/changes tests; `chore` handles maintenance. Keep each commit to one logical change. Avoid `update`, `final`, `final final`, `changes`, `done`, or `fixed everything`.

## Task management and communication (proposed)

Use GitHub Issues and a GitHub Project as the project task record. Create a Kanban flow:

**Backlog → Ready → In Progress → In Review → Testing → Done**

Suggested labels: `team:kids`, `team:elderly`, `team:adults`, `area:shared`, `type:feature`, `type:bug`, `type:content`, `type:translation`, `type:accessibility`, `type:documentation`, `priority:P0`, `priority:P1`, `priority:P2`, `blocked`.

Every issue should include a clear title and description, assigned person and team, expected result, likely files, dependencies, acceptance criteria, deadline, and reviewer. Before starting, search Issues and Projects and ask whether another person has started the same work. Shared work must have an integration issue and named affected reviewers.

Hold a daily 10–15 minute coordination meeting during the active build period. Each member reports only what helps unblock the team:

```text
Yesterday:
Today:
Blockers:
Files being modified:
Help required:
Pull request link:
```

Chat groups are useful for quick discussion. Record approved decisions, scope changes, and technical agreements in GitHub or the common decision log so absent members and AI assistants can find them.

## Design system and accessibility

### Shared visual direction

Preserve the existing visual identity where practical. These tokens are already present in `src/styles/global.css`; use them as the shared baseline and change them only through a reviewed design issue.

| Token group | Existing baseline / proposed use |
|---|---|
| Brand | Navy `#111827`, mid navy `#1f2937`, teal `#0f4c3a`, bright teal `#0a3629`; forest `#193e32` and marigold `#d97706` are also defined. |
| Surfaces/text | Background `#faf9f6` (paper `#faf7ef`), surface `#ffffff`, text `#111827`, muted text `#4b5563`, border `#e5e7eb`. |
| Kids accent | Sky `#0284c7` with sky-light `#e0f2fe`; yellow/orange can mark friendly highlights. |
| Adults accent | Rose `#8f3d63`, plum `#4a2742`, teal `#1f6a63`, and gold `#9a6518` (defined in `src/features/women/women.css`, which styles the Adults portal; legacy `--women-purple`/`--women-pink` tokens remain in `global.css`). |
| Elderly accent | Teal `#0f766e`, green `#15803d`, soft green `#dcfce7`, cream `#fefce8`. |
| Typography | Existing `--font-sans`: Atkinson Hyperlegible with Noto Sans Devanagari, Noto Sans Gujarati and system fallback; `--font-display`: Plus Jakarta Sans with the same script fallbacks. Confirm Gujarati and Devanagari glyph coverage; retain fallbacks and do not rely on a network font being available. |
| Radius/shadow | Existing radii: 10, 16, 24 px, and pill; existing small/medium/large shadows are in `global.css`. |
| Buttons/touch | Proposed minimum height 44 px and comfortable horizontal padding; preferred interactive target at least 44 × 44 CSS px. Keep visible labels and focus styles. |
| Spacing/icons | Proposed 4 px spacing base with 8/12/16/24/32 px steps; keep common icon sizing consistent and pair unfamiliar icons with text. |
| Responsive behavior | Breakpoints vary by feature: shared styles use 1024, 980, 900, and 600 px, while the Adults portal uses 1180, 1024, 900, 620, and 380 px. Reuse the breakpoints of the feature you are editing; test narrow phones, tablets, and desktop. |
| States | Existing success, danger, and warning color tokens are defined in `global.css`. Always pair color with text/icon/semantics. |

Use CSS variables and shared styles rather than audience-local copies of brand tokens. Preserve one logo, navbar, footer, language selector, accessibility controls, home/back patterns, lesson cards, quiz patterns, and feedback language. Use recognizable icons with visible text labels. Keep animation purposeful and honor reduced-motion preferences.

Do not introduce three separate navigation systems or let team CSS override unrelated screens. Familiarity and clarity are more important than decoration.

### Accessibility target

Design and evaluate against **WCAG 2.2 AA** as a target. This is not a claim of formal conformance. At minimum:

- Use semantic HTML, logical headings, accessible names, descriptive links, and informative-image alt text.
- Support complete keyboard navigation with visible focus; never use color alone to communicate correctness or status.
- Prefer touch targets at least 44 × 44 CSS pixels. Ensure readable contrast and allow text resizing without loss of content or function.
- Provide a larger-text mode. For Elderly large-text mode, aim for approximately 20–24 px body text where layout permits.
- Respect reduced-motion settings. Do not impose unnecessary timers. Provide captions or transcripts for instructional video.
- Offer read-aloud where available, with readable on-screen content as fallback.
- Keep instructions simple and feedback encouraging. Children need age-appropriate language; no audience should be shamed or insulted.
- Make restart, back, home, and exit actions easy to find. Test mobile layouts and keyboard interaction.

## Localization and speech

English, Hindi, and Gujarati are required throughout the product. Current UI localization uses one `LanguageProvider` exposed by `useLanguage()`; strings come from `src/data/translations.js` and from feature-local catalogs (for example `homeCopy`, `chatbotCopy`, `emergencyHelp`, `kidsTranslations.js`, `women/i18n/`, Elderly translation packs, SMS translations, and `adultPaths.js`). Preserve each catalog's structure unless an approved issue plans a migration. Lesson/quiz data currently stores localized content in per-language fields (for example `en`, `hi`, `gu`); do not impose a new schema without adapting existing consumers.

Rules for new work:

1. Put reusable user-facing UI strings in the centralized catalog; avoid hardcoded JSX copy when it should switch language.
2. Use stable keys independent of translated text. Keep equivalent key sets in English, Hindi, and Gujarati.
3. Translate buttons, navigation, question/answer text, explanations, safety warnings, errors, empty states, and simulator feedback—not just headings.
4. Preserve language when navigating; save it locally; set the document `lang` attribute. The current provider does the latter two for its language selection.
5. Check Gujarati and Devanagari fonts, line wrapping, and mobile layout. Avoid fixed heights that clip translated content.
6. Have a fluent human review AI-generated translations. Do not mark incomplete text as ready.
7. English fallback is a defensive runtime behavior in the current `t()` helper; it does not make a missing Hindi/Gujarati translation acceptable for release.

Conceptual key examples: `common.next`, `common.back`, `common.tryAgain`, `kids.password.title`, `elderly.upi.title`, `adults.shopping.title`, `safety.neverShareOtp`. New files or scripts for catalog validation are **proposed**; none currently appears in `package.json`. Until automated validation is approved, reviewers should compare the nested keys in all three catalog objects and keep a translation checklist on each content/UI issue. Missing required translations block release.

Read Aloud loads an MP3 on demand from `public/narration/`. Interactive exercises play a sequence of recorded phrases. A changed script or unavailable recording falls back to browser speech, with preference for the selected Indian locale and natural or enhanced voices. The backend can also render spoken chatbot replies when the local TTS models are configured. The credits file lists the voice models and source datasets. Fluent-speaker listening checks on the exhibition devices are still useful for accents and technical words.

To update recordings, download the three pinned Indic Tiny TTS models listed in [the credits](public/narration/CREDITS.txt) into `english/`, `hindi/`, and `gujarati/` under a local models directory. Include each model’s `config.json` and `onnx/` directory and the Gujarati release’s shared `indic_tiny_tts/` Python package. Install NumPy, ONNX Runtime and ffmpeg on the generation machine, then run `python scripts/narration/render.py /path/to/models`. The script reads the curriculum from the repository and updates the recordings and playback index.

## Lesson and quiz content contracts

### Existing content shape

Current Kids lesson records in `src/data/lessons.js` use numeric `id` and `number`, an icon key, and `en`/`hi`/`gu` content objects with fields such as `title`, `intro`, `objectives`, `explanation`, `examples`, `dos`, `donts`, and `knowledgeCheck` (`question`, `options`, `correctIndex`, `explanation`). Current Kids quiz data in `src/data/quizzes.js` is grouped by lesson ID, then language, with `topicTitle` and question entries containing question text (`q`), `options`, `correctIndex`, and `explanation`. Preserve compatibility with current renderers. These current shapes do not yet provide every metadata field proposed below.

### Proposed common lesson contract

For new or migrated lessons, add an agreed stable string ID (for example `kids-password-01`, `elderly-upi-01`, `adults-shopping-01`) independent of language. A full proposed record should include audience, category, localized title and summary, learning objective, difficulty, estimated duration, ordered steps, visual example/alt text, real-world relevance, do/don't guidance, safety warning where applicable, practice activity, quiz reference, previous/next IDs, read-aloud text, completion identifier, content sources, and review date.

Complete illustrative multilingual lesson record (proposed schema; do not paste into production until an adapter and schema owner are approved):

```js
{
  id: 'elderly-upi-01',
  audience: 'elderly',
  category: 'payment-safety',
  difficulty: 'beginner',
  estimatedMinutes: 6,
  objective: {
    en: 'Recognize when a UPI PIN should be entered and protect it from others.',
    hi: 'पहचानें कि UPI PIN कब डालना चाहिए और इसे दूसरों से सुरक्षित रखें।',
    gu: 'UPI PIN ક્યારે દાખલ કરવો તે ઓળખો અને તેને બીજાથી સુરક્ષિત રાખો.'
  },
  title: {
    en: 'Keep your UPI PIN private',
    hi: 'अपना UPI PIN गोपनीय रखें',
    gu: 'તમારો UPI PIN ખાનગી રાખો'
  },
  description: {
    en: 'Practise how to respond when a message asks for a PIN to receive money.',
    hi: 'जब कोई संदेश पैसे पाने के लिए PIN मांगे, तब सही कदम का अभ्यास करें।',
    gu: 'પૈસા મેળવવા PIN માંગતા સંદેશનો યોગ્ય જવાબ આપવાનો અભ્યાસ કરો.'
  },
  steps: {
    en: ['A fictional contact says you must enter a UPI PIN to receive a payment.', 'Pause. Do not enter or tell anyone your PIN.', 'Verify the situation using your official payment app or a trusted person.'],
    hi: ['एक काल्पनिक संपर्क कहता है कि भुगतान पाने के लिए UPI PIN डालना होगा।', 'रुकें। अपना PIN न डालें और न किसी को बताएं।', 'आधिकारिक भुगतान ऐप या भरोसेमंद व्यक्ति से स्थिति की पुष्टि करें।'],
    gu: ['એક કાલ્પનિક સંપર્ક કહે છે કે ચુકવણી મેળવવા UPI PIN દાખલ કરવો પડશે.', 'રોકાઓ. તમારો PIN દાખલ ન કરો કે કોઈને કહો નહીં.', 'સત્તાવાર ચુકવણી એપ અથવા વિશ્વાસુ વ્યક્તિ પાસે ખાતરી કરો.']
  },
  visualExample: {
    description: {
      en: 'A clearly fictional message card labeled Practice Mode; no real app branding, link, phone number, or payment handle.',
      hi: 'अभ्यास मोड लेबल वाला पूरी तरह काल्पनिक संदेश कार्ड; कोई असली ऐप ब्रांड, लिंक, फ़ोन नंबर या भुगतान पता नहीं।',
      gu: 'પ્રેક્ટિસ મોડ લખેલું સંપૂર્ણ કાલ્પનિક સંદેશ કાર્ડ; કોઈ વાસ્તવિક એપ બ્રાન્ડ, લિંક, ફોન નંબર કે ચુકવણી સરનામું નહીં.'
    },
    alt: {
      en: 'Practice message asks for a PIN to receive money.',
      hi: 'अभ्यास संदेश में पैसे पाने के लिए PIN मांगा गया है।',
      gu: 'અભ્યાસ સંદેશમાં પૈસા મેળવવા PIN માંગવામાં આવ્યો છે.'
    }
  },
  realWorldRelevance: {
    en: 'A request to enter a PIN is an instruction to authorize an action; stop and check what the payment app says before continuing.',
    hi: 'PIN डालने का अनुरोध किसी कार्रवाई की अनुमति मांगता है; आगे बढ़ने से पहले रुकें और भुगतान ऐप में विवरण जांचें।',
    gu: 'PIN દાખલ કરવાની વિનંતી કોઈ ક્રિયાની મંજૂરી માંગે છે; આગળ વધતા પહેલાં રોકાઈને ચુકવણી એપમાં વિગતો તપાસો.'
  },
  dos: {
    en: ['Keep your UPI PIN secret.', 'Check the transaction details in your official app.', 'Ask a trusted person if you are unsure.'],
    hi: ['अपना UPI PIN गोपनीय रखें।', 'आधिकारिक ऐप में लेन-देन का विवरण जांचें।', 'संदेह हो तो भरोसेमंद व्यक्ति से पूछें।'],
    gu: ['તમારો UPI PIN ગુપ્ત રાખો.', 'સત્તાવાર એપમાં વ્યવહારની વિગતો તપાસો.', 'શંકા હોય તો વિશ્વાસુ વ્યક્તિને પૂછો.']
  },
  donts: {
    en: ['Do not tell or send your PIN to anyone.', 'Do not enter a PIN just because a message asks you to receive money.'],
    hi: ['अपना PIN किसी को न बताएं और न भेजें।', 'सिर्फ पैसे पाने के लिए आए संदेश के कारण PIN न डालें।'],
    gu: ['તમારો PIN કોઈને કહો કે મોકલો નહીં.', 'માત્ર પૈસા મેળવવા માટેના સંદેશને કારણે PIN દાખલ ન કરો.']
  },
  safetyWarning: {
    en: 'This is a simulation. Never enter a real UPI PIN, OTP, or account detail here.',
    hi: 'यह एक अभ्यास है। यहां कभी असली UPI PIN, OTP या खाते का विवरण न डालें।',
    gu: 'આ માત્ર અભ્યાસ છે. અહીં ક્યારેય સાચો UPI PIN, OTP કે ખાતાની વિગતો દાખલ ન કરો.'
  },
  practice: {
    id: 'elderly-upi-pin-practice',
    prompt: {
      en: 'What should you do when a message asks for your PIN so you can receive money?',
      hi: 'पैसे पाने के लिए संदेश में PIN मांगे जाने पर आपको क्या करना चाहिए?',
      gu: 'પૈસા મેળવવા સંદેશમાં PIN માંગવામાં આવે ત્યારે શું કરવું જોઈએ?'
    },
    correctChoiceId: 'stop-and-verify'
  },
  quizId: 'elderly-upi-quiz-01',
  previousLessonId: null,
  nextLessonId: 'elderly-upi-02',
  readAloud: {
    en: 'Keep your UPI PIN private. Pause and verify before authorizing a payment.',
    hi: 'अपना UPI PIN गोपनीय रखें। भुगतान की अनुमति देने से पहले रुकें और पुष्टि करें।',
    gu: 'તમારો UPI PIN ખાનગી રાખો. ચુકવણી મંજૂર કરતાં પહેલાં રોકાઓ અને ખાતરી કરો.'
  },
  completionId: 'elderly-upi-01',
  sources: [{
    title: 'Reserve Bank of India, Be(A)ware booklet',
    url: 'https://rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf',
    verifiedOn: '2026-12-09'
  }],
  reviewDate: '2026-12-09'
}
```

The RBI source supports the core UPI safety guidance in this illustrative lesson. Verify that the link and advice remain current before publishing or exhibiting the lesson; source metadata is not a substitute for faculty/content review. Shared lesson-rendering components should be reused where possible; do not migrate existing content in the same change as unrelated features.

### Quiz standards and proposed assessment plan

The current schema uses `correctIndex`, which is positional. For new schema work, prefer a stable answer ID so option reordering or translation cannot silently change correctness. Add a migration plan before changing existing consumers.

Each question should have a stable question ID, linked lesson/skill ID, localized question and options, stable correct-answer ID, localized explanation, constructive feedback, and difficulty. Avoid ambiguous or trick questions. Confirm the right answer remains right in every language. Never determine correctness by comparing translated text. Allow retries and explain mistakes. Calculate scores consistently.

Proposed assessment sequence:

1. A short baseline assessment before instruction.
2. Lesson-level checks that teach as they assess.
3. A post-training assessment with comparable objectives and difficulty.
4. An optional digital-confidence questionnaire with minimal, non-identifying questions.
5. Optional completion certificate that requires no personal information.

Illustrative calculation only: **learning improvement = post-training percentage − pre-training percentage**. If a sample learner scores 40% before and 80% after, the change is **40 percentage points**. This is an example, not project research or an observed outcome. Never invent scores, participant counts, success rates, or findings.

## Privacy and data handling

The app has no end-user account system, but it now includes an Express backend with PostgreSQL/pgvector for AI knowledge, content, achievements, and progress APIs. The frontend stores language, accessibility preferences, and Kids/Adults/Elderly progress in browser localStorage using the prefix `digital_saathi_khj227_` plus logical keys such as `language`, `text_size`, `high_contrast`, `kids_progress`, `women_progress`, and `elderly_progress`. Admin and reviewer access to the backend uses API keys, not user accounts. The SMS Suraksha checker never stores or transmits message text. This is the actual current convention; do not silently replace it with the proposed versioned naming scheme below. Existing progress must be considered during any migration.

Proposed future namespaced examples (not currently implemented):

```text
digital-saathi:v1:settings
digital-saathi:v1:kids:progress
digital-saathi:v1:elderly:progress
digital-saathi:v1:adults:progress
```

If keys or schema change, document and implement a migration that preserves existing non-sensitive progress. A reset must ask for confirmation and remove only Digital Saathi data. The existing Kids reset follows a confirmation path in the UI and removes its one progress key; do not clear unrelated localStorage entries.

Local progress is specific to that browser and device; it is not an account backup. Store only non-sensitive preferences and learning state. Never store passwords, OTPs, UPI PINs, Aadhaar numbers, banking credentials, children's identifying details, or sensitive survey responses. Do not add covert analytics or expose secrets/API keys. Community research must use a separate faculty-approved, consent-based process: collect the minimum necessary, anonymize records, publish only approved aggregate findings, and obtain appropriate guardian consent and child assent for child participants under faculty guidance.

## Cyber safety content rules

Content must be defensive, educational, age-appropriate, and actionable. Teach learners never to share OTPs or UPI PINs; verify recipients before paying; never enter a UPI PIN just to receive money; pause before following suspicious links or installing unknown apps; use strong, unique passwords and two-factor authentication where available; recognize impersonation and fake support calls; block/report suspicious contacts; and ask a trusted person or official service for help.

Research safety claims from reliable, current sources such as the Reserve Bank of India, CERT-In, National Payments Corporation of India, National Cyber Crime Reporting Portal, and official government service websites. Record the exact source and verification date in the content issue or content record. Recheck reporting instructions before exhibition; do not publish an unverified helpline or URL.

Never implement functional phishing, credential capture, malware, real transactions, realistic credential-entry login pages, unrestricted stranger messaging, or live scam links. Demonstrations must be fictional, clearly marked as practice, and incapable of causing financial or privacy harm.

## Shared component contracts

The components listed below are verified by path and component declaration. The table records only prop contracts visible from the current function signatures; inspect the component before relying on details of runtime behavior. Do not infer extra props or guarantees from the component name.

| Component and path | Current signature | Purpose / contract notes |
|---|---|---|
| `Navbar` - `src/components/Navbar.jsx` | no declared props | Shared top navigation; reads language and accessibility context and links to Home, Kids, Adults, and Elderly. |
| `Footer` - `src/components/Footer.jsx` | no declared props | Shared footer; reads shared app context as needed. |
| `LanguageSelector` - `src/components/LanguageSelector.jsx` | `{ id = 'lang-select' }` | Language selection control; optional DOM ID. |
| `AccessibilityToolbar` - `src/components/AccessibilityToolbar.jsx` | no declared props | Text-size, high-contrast, and simplified-navigation controls; reads and writes the accessibility context. |
| `SpeechButton` - `src/components/SpeechButton.jsx` | `{ text, speechLanguage, speechUrl }` | Plays recorded text or phrase sequences, with a browser speech fallback; optional language and audio URL overrides. |
| `LessonCard` — `src/components/LessonCard.jsx` | Required: `lesson` (object), `isCompleted` (boolean), `onMarkComplete` (function). Optional: `onPrev`, `onNext` (functions), `hasPrev`, `hasNext` (booleans). | Reads current language with English fallback; current lesson data needs `id`, `number`, `icon`, and language content including `knowledgeCheck`. Callback details are determined by use in the file. |
| `QuizCard` — `src/components/QuizCard.jsx` | Required: `questionObj` (question object), `questionNumber`/`totalQuestions` (numbers), `selectedOption` (number or `null`), `onSelectOption` (function), `questionLabel`, `correctText`, `wrongText` (strings). | Current question object needs `q`, `options`, `correctIndex`, `explanation`. Displays answer feedback and read-aloud. |
| `ProgressBar` — `src/components/ProgressBar.jsx` | Optional: `value` (number, default `0`), `max` (number, default `100`), `label` (string, default empty). | Progress display. Keep label meaningful and preserve accessible value reporting from current implementation. |
| `GameFeedback` — `src/components/GameFeedback.jsx` | Optional: `type` (string; default `info`, current variants include `success` and `danger`), `title`, `explanation`, `tip` (strings). | Feedback display with `role="status"` and polite live announcement. Preserve readable text; color is not the only signal. |
| `SectionCard` - `src/components/SectionCard.jsx` | Required: `title`, `description`, `tag`, `buttonText`, `to` (strings), `icon` (Lucide-compatible component). Optional: `variant` (default `'kids'`), `activePortal` (default `true`). | Homepage portal card. Verify route and accessible link text when reusing. |

Additional shared components include `EmergencyHelp({ audience, selected, children })`, `MarkdownMessage({ content })`, `SourceDetailModal({ source, onClose })`, `TopicIllustration({ variant, caption, compact })`, `ChatbotWidget()`, `QuickSafetyCheck()`, `HomeHeroIllustration()`, `BackToTop()`, and the `ModuleGuide` helpers (`GuideBar`, `GuideHero`, `GuideTask`, `GuideDirectory`). Inspect each file before relying on runtime behavior.

The shared-component maintainer is the platform integration coordinator/designated maintainer; audience teams own content and styles inside their assigned feature folders. This usage sketch follows the current component signatures and current call sites. `currentLesson`, `question`, callback functions, and translated labels are supplied by the calling feature, as in the existing Kids implementation:

```jsx
<Navbar />
<Footer />
<LanguageSelector id="portal-language" />
<AccessibilityToolbar />
<SpeechButton text={readableText} />
<LessonCard
  lesson={currentLesson}
  isCompleted={isCompleted}
  onMarkComplete={handleComplete}
  onPrev={handlePrevious}
  onNext={handleNext}
  hasPrev={hasPrevious}
  hasNext={hasNext}
/>
<QuizCard
  questionObj={question}
  questionNumber={1}
  totalQuestions={5}
  selectedOption={selectedOption}
  onSelectOption={handleSelectOption}
  questionLabel={questionLabel}
  correctText={correctLabel}
  wrongText={incorrectLabel}
/>
<ProgressBar value={completed} max={total} label={progressLabel} />
<GameFeedback type="success" title={feedbackTitle} explanation={feedbackText} />
<SectionCard
  variant="kids"
  tag={tag}
  title={title}
  description={description}
  buttonText={buttonLabel}
  to="/kids"
  icon={ShieldIcon}
/>
```

These are examples of prop shape, not a new API contract; verify implementation before relying on behavior. Future shared components need documented purpose, file location, required/optional props and types, expected behavior, accessibility requirements, usage example, and maintaining owner. Add this contract in the PR that creates or changes the component. Breaking changes require affected-team review and migration instructions. Do not import another portal's private implementation to avoid creating a shared contract.

## Coding and AI-assisted development

### Coding conventions

- Use the existing React functional-component, JavaScript/JSX, and CSS patterns. Follow React hook rules.
- Use PascalCase for components and camelCase for functions/variables; keep filenames consistent with nearby code.
- Keep components focused; separate content from presentation and simulator logic from UI where useful.
- Avoid duplicate logic, global mutable state, deeply nested components, unnecessary packages, and unstable list keys.
- Handle missing, empty, and invalid states. Avoid unhandled runtime errors and remove temporary console output.
- Reuse route and content identifiers from shared configuration where one exists; do not invent a second source of truth.
- Use UTF-8, consistent line endings, and small scoped diffs. No unrelated formatting changes.
- ESLint and Prettier are not configured in the current package scripts. Propose a shared configuration for review before any team adds tooling; do not independently reformat the repository.
- Do not modify package files except through an approved dependency/configuration issue with compatibility rationale.

### AI-assisted work policy

AI tools can help, but the assigned student owns the result. Every AI coding session must first read this README, `package.json`, relevant existing components/data, the assigned issue, ownership rules, and current translation/style conventions. AI must inspect before editing, limit changes to approved files, preserve other teams' work and working features, reuse existing components, avoid unnecessary dependencies or stack changes, maintain all three languages and accessibility, and never rewrite the app to implement one feature.

Before a PR, the member must inspect all changed files, run only relevant commands that actually exist, report commands and outcomes accurately, disclose limitations/unresolved errors, and list changed files. No AI or member may commit, push, merge, or deploy without the appropriate authorization. Never claim verification that did not happen.

Reusable prompt for members:

> You are contributing to Digital Saathi KHJ227. Read this README, `package.json`, the existing implementation relevant to my task, and my assigned GitHub issue first. My team is **[TEAM]** and my issue is **[ISSUE]**. Modify only the approved files. Preserve shared architecture, existing features, accessibility, and English, Hindi, and Gujarati support. Reuse current components and conventions. Do not add dependencies or change the stack unless the issue explicitly records approval. If the task needs files outside my ownership, stop and explain the dependency so I can get the required team-lead approval. Before finishing, list changed files, commands actually run and their results, and known limitations. Do not commit, push, merge, or deploy.

## Quality assurance and release readiness

The frontend `package.json` defines no test, lint, or formatting script, although `node --test` suites exist across features (for example `src/features/cyber-safety/sms-checker/tests/` and the Elderly feature tests), and the backend has its own package scripts. This documentation change does not claim any tests were run. For every feature issue, write acceptance criteria before coding and a verification checklist appropriate to the change. At minimum, reviewers should check:

- The relevant route and adjacent routes still render and navigation works.
- English, Hindi, and Gujarati strings are present, readable, and do not clip on mobile.
- Keyboard use, visible focus, labels, target sizes, feedback, and reduced-motion behavior are considered.
- Simulator interactions remain fictional, retryable, keyboard/mobile usable, and incapable of real transactions or credential capture.
- Progress and reset affect only the intended Digital Saathi keys; existing user progress is not silently discarded.
- Invalid, empty, unsupported speech, and storage failure states do not break the page.
- The PR contains only issue-related files and explains changes, review needs, verification, and limitations.

The maintainer should establish a minimal shared verification command set (including build and an agreed manual accessibility/localization checklist) as a separate issue before making checks mandatory. Do not add tests or tooling independently. A release is ready only after critical issues are closed, all three portals and languages have been reviewed, safety claims are sourced, all PR conversations are resolved, and a maintainer has approved the release PR.

## Exhibition preparation (proposed)

Prepare an offline-capable local demo plan. Deployment assets now exist (`deploy/`, `compose.production.yaml`), but no public deployment URL is documented. Before the second week of January 2027:

1. Agree the exhibition build and freeze dates with faculty; identify the maintainer and approved release commit.
2. Rehearse the exact demo flow on the exhibition laptop, projector, touch device, and available network conditions.
3. Confirm `npm ci`, `npm run build`, and local preview work on the prepared machine; keep the approved source and dependencies available for recovery.
4. Verify routes, all three languages, text scaling, keyboard access, read-aloud where available, and fictional practice simulators.
5. Prepare a concise learner journey: choose language → select portal → complete a lesson → practise safely → review feedback → take a quiz.
6. Avoid collecting identifiable participant data during public demonstrations. Obtain faculty approval and appropriate consent before any research or survey activity.
7. Provide a clear explanation that payment and scam examples are simulated and that progress is saved only in the local browser where applicable.
8. Assign demonstration roles among the existing 23 members; record the final roster and backup plan without adding a fictional member.

## Decision log and project contacts

Maintain important architectural decisions in a common decision log (for example `docs/decisions/README.md`; `docs/` currently holds the SMS Suraksha records but no decision log). Each entry should record date, decision, context, alternatives considered, affected paths/teams, approver(s), and migration/reversal notes. Record approval in the linked GitHub issue or PR. Messaging is for discussion; the issue/PR/doc is the durable decision.

| Contact / responsibility | Name | GitHub username / contact |
|---|---|---|
| Faculty mentor | Ms. Shraddha Doshi | `[confirm channel]` |
| Co-faculty mentor | Ms. Dhruvisha Panchal | `[confirm channel]` |
| Platform integration coordinator (one of E01/K01/A01) | `[confirm]` | `[@username]` |
| Repository maintainer | `[confirm]` | `[@username]` |
| Kids / Elderly / Adults leads | `[confirm]` | `[@username]` |

**Constitution maintenance:** the team leads and repository maintainer should review this document when architecture, ownership, safety, or release policy changes. Keep the implementation inventory factual and date each material update. A policy change requires an issue, review from affected teams, and a README update in the same approved change.


---

## Phase 10 — SMS Suraksha (SMS Safety Checker)

### Overview
**SMS Suraksha** is a native, client-side, privacy-preserving SMS fraud detection and cyber safety intelligence feature integrated into Digital Saathi at `/cyber-safety/message-checker` (the old `/cyber-safety/sms-checker` path redirects). It helps Elderly, Kids, Adults, and general learners check suspicious SMS messages in **English**, **Hindi (हिंदी)**, and **Gujarati (ગુજરાતી)** without sending any message content to external servers or AI providers.

### KHOJ Exhibition Summary
Digital Saathi integrates a privacy-preserving SMS fraud detection feature that analyzes suspicious messages directly on the user's device. It identifies common fraud indicators and explains possible risks in English, Hindi and Gujarati without transmitting private messages to external servers.

### Architecture & Privacy Model
- **Client-Side Engine (`src/features/cyber-safety/sms-checker/engine/`):** Deterministic, zero-dependency JavaScript detection pipeline (`analyzeSms({ message, locale })`) running strictly in browser memory.
- **Original Source Migration & Attribution:** Migrated from [Fake SMS Detection System](https://github.com/securitywithhem/Fake-SMS-Detection-System.git) (Commit `f66092f6ba77d683233c2eff301e4899ba541e5c`, Author: Hem Nikesh Gabhawala). Original Python rules (`GOVERNMENT_KEYWORDS` and `SCAM_PATTERNS`) are preserved and parity-tested against `final_script.py`.
- **Enhanced Multilingual & Context-Aware Rules:** Supports English, Hindi, Gujarati, and common transliterated scam phrases across OTP theft, KYC threats, UPI PIN traps, fake lotteries, job scams, electricity disconnection threats, government impersonation, delivery scams, gaming rewards, shopping refunds, and investment scams, with defensive-advice suppression to reduce false positives.
- **Local URL Structural Inspection:** Inspects URLs locally for IP hosts, embedded `@` userinfo, URL shorteners, Punycode/mixed-script domains, dangerous schemes (`javascript:`, `data:`), and risky TLDs without ever fetching, resolving, or rendering extracted URLs as clickable links.
- **Privacy Guarantee:** Real SMS text is never sent to Gemini, backend APIs, PostgreSQL, `localStorage`, `sessionStorage`, URL query parameters, or speech synthesis.
- **Shared Portal Integration:** Accessible from `/cyber-safety/message-checker`, Home (`src/pages/Home.jsx`), the Elderly Cyber Safety dashboard (`src/features/elderly/cyber-safety/CyberSafetyDashboard.jsx`), and the Kids Practice Centre (`src/features/kids/KidsPracticeCentre.jsx`).

### Limitations
- Rule-based detection can produce false positives and false negatives.
- Sender authenticity cannot be verified from SMS text alone.
- URLs are analyzed structurally on-device; external URL reputation is not queried.
- Results provide educational guidance and do not guarantee a message is genuine or safe.

### Developer Commands
- **Install dependencies:** `npm ci`
- **Start dev server:** `npm run dev`
- **Open feature:** Navigate to `/cyber-safety/message-checker`
- **Run SMS Suraksha tests:** `node --test src/features/cyber-safety/sms-checker/tests/*.test.js`
- **Run all frontend unit tests:** `node --test` (Node 22 discovers `*.test.js` recursively; works on Windows, macOS, and Linux)
- **Production build:** `npm run build`

See `docs/phase-10-sms-suraksha/` for full architecture decisions, source attribution, verification logs, and completion report.

## CI/CD and deployment

Pull requests to main run application and container checks. Main publishes tested web and API images to GHCR. OCI deployment is opt-in and uses immutable digests with rollback. See the [release and recovery guide](docs/CI-CD-DEPLOYMENT.md) before enabling production.
