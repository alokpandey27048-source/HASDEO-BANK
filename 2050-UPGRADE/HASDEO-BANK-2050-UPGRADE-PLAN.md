# HASDEO BANK 2050 — Master Upgrade Blueprint

## Baseline and non-negotiable constraints

This package preserves the supplied HASDEO BANK project as its starting point. The original navy/champagne visual identity, page structure, existing JavaScript, royal card artwork, customer flows, owner panel, and current database model are not intentionally redesigned in this consolidation step.

**Product status:** educational banking simulation. It is not a licensed bank, does not connect to payment rails, and must not accept real card credentials, OTPs, PINs, Aadhaar data, or real customer banking information.

## Upgrade goals

### 1. Experience layer — preserve the existing design
- Keep the existing page layout, navigation, content order, and navy/gold brand palette.
- Add optional, lightweight motion: section reveal, subtle card depth, chart transitions, and restrained loading states.
- Respect `prefers-reduced-motion`; avoid permanent animation loops and heavy canvas/WebGL effects.
- Keep mobile layouts readable and usable.
- Add an optional futuristic visual layer only inside existing sections; do not replace the current website shell.

### 2. Customer workspace
- Account overview with balance/activity summaries and accessible charts.
- Transaction search, filters, statement export, and clear demo labels.
- Card theme management using the existing royal card assets.
- Savings-goal planner and financial-literacy explanations.
- Notifications and support ticket tracking.
- Currency conversion and market reference data clearly marked as indicative and provider-dependent.
- AI help for explaining website features and demo transaction records, with no authority to execute financial actions.

### 3. AI capabilities
- Existing support AI remains server-side and requires a privately configured API key.
- Add grounded answers from owner-maintained website knowledge and approved help content.
- Separate factual account data from generated explanations.
- Add clear uncertainty and source labels; do not invent rates, transactions, balances, or policy.
- AI must never receive passwords, transfer codes, API keys, OTPs, or unnecessary personal data.
- AI may explain and summarize; it must not independently approve transfers, alter balances, or make real financial decisions.

### 4. Owner command centre
- Preserve the existing single-owner login model and current owner panel.
- Add customer/activity summaries, support queue, AI knowledge management, service health, backup history, and audit views.
- Require server-side authorization for every owner action.
- Record security-relevant changes in an append-only audit trail where practical.
- Never expose secrets in the browser, logs, exported reports, or AI context.

### 5. Security and reliability
- Review session handling, password hashing, CSRF protections, authorization boundaries, input validation, rate limiting, and security headers.
- Add safe error responses and structured server-side logging without credentials or sensitive values.
- Keep database migrations backward-compatible and test them against a copied database first.
- Verify backup integrity and document restore procedures before schema changes.
- Use feature flags for new modules and keep rollback paths.

### 6. Backend and deployment
- Keep Java 17 / Spring Boot unless a separately tested migration is approved.
- Keep PostgreSQL/Neon as the current persistence layer.
- Keep all credentials in hosting environment variables or a managed secret store.
- Keep Render deployment configuration explicit and repeatable.
- Run automated tests and a production build before every deployment.
- Use a staging deployment and database backup before production rollout.

## Delivery phases

| Phase | Scope | Release gate |
|---|---|---|
| 0 — Baseline safety | Preserve supplied project, inventory routes/assets, syntax and build checks, backup/rollback instructions | Existing site starts and core flows pass smoke tests |
| 1 — UX foundation | Reduced-motion support, lightweight transitions, accessible loading/error states, mobile checks | No layout regression; keyboard and mobile checks pass |
| 2 — Customer intelligence | Transaction search/filter, improved statements, savings insights, notification centre | Demo data remains consistent; exports verified |
| 3 — AI intelligence | Grounded assistant, owner knowledge, safe summaries, privacy filters | No secret leakage; AI cannot mutate balances or authorize actions |
| 4 — Owner command centre | Audit views, service diagnostics, backup status, support workflow | Owner-only endpoints tested for unauthorized access |
| 5 — Hardening | Security review, rate limits, dependency checks, database migration tests | Automated tests and staging deployment pass |
| 6 — Optional integrations | Only compliant, authorized sandbox/provider integrations | Provider approval, legal review, and separate security review |

## Important boundary

Real deposits, withdrawals, transfers, cards, loans, investments, identity verification, and payments require authorized financial providers, regulatory compliance, and independent security/legal review. A visual demo or database balance update is not a real banking service.
