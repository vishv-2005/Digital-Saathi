# Phase 10 Architecture Decisions — SMS Suraksha

## ADR-001: Native Feature Integration
- **Decision:** Implement SMS Suraksha as a native React feature under `src/features/cyber-safety/sms-checker/` with canonical route `/cyber-safety/sms-checker`.
- **Rationale:** Matches Digital Saathi's modular feature architecture, avoids iframes or external apps, and preserves consistent theming, routing, and accessibility.

## ADR-002: Client-Side Detection Engine
- **Decision:** Port the original Python detection logic (`final_script.py`) to pure, deterministic, zero-dependency JavaScript in `src/features/cyber-safety/sms-checker/engine/`.
- **Rationale:** Runs locally in browser memory, requires no Python runtime, no backend, no database, and no external network/AI calls.

## ADR-003: Shared Architecture Across Portals
- **Decision:** Build one shared detection engine and one reusable `SmsChecker` interface accessible from Home, Elderly, Kids, and Women portals (plus a compact/portal-aware entry experience).
- **Rationale:** Prevents duplicating detection engines across Elderly, Kids, and Women portals while allowing portal-specific contextual framing and sample messages.

## ADR-004: Privacy by Design
- **Decision:** Keep all real user-entered SMS text strictly in transient React component state; never send to Gemini, backend APIs, `localStorage`, `sessionStorage`, URL query parameters, analytics, or console logs.
- **Rationale:** Protects sensitive user messages (OTPs, banking alerts, personal details) from leakage.

## ADR-005: Explainable Risk Classification
- **Decision:** Classify messages into `low`, `medium`, `high`, or `unknown` with structured `indicators` (ruleId, type, severity, messageKey), `categories`, `recommendationKeys`, and `disclaimerKey`. No arbitrary AI confidence percentages.
- **Rationale:** Digitally inexperienced users need clear, understandable explanations and actionable next steps, not opaque scores.

## ADR-006: Backward Compatibility
- **Decision:** Preserve all existing routes (`/`, `/kids`, `/women`, `/elderly`, `/admin/knowledge`), existing portals, `WomenChecker`, `ElderlyCyberSafety`, `KidsPracticeCentre`, and existing translation keys.
- **Rationale:** Zero regressions to Phase 1–9 work.

## ADR-007: No Unnecessary Dependencies
- **Decision:** Use native JavaScript, React 18, React Router 7, Lucide React icons, and Node's built-in `node:test` runner. Zero new npm packages added.
- **Rationale:** Minimizes bundle size, supply-chain risk, and maintenance overhead.
