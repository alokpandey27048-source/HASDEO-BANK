HASDEO BANK 2050 — ADDITIVE ANIMATION + AI UPGRADE

This package is based on the supplied HASDEO BANK source ZIP. Existing page structure, brand, colours, customer/admin workflows, server routes, database code, and royal card assets were retained. Changes are additive in:
- src/main/resources/static/style.css
- src/main/resources/static/app.js

Added:
- Futuristic motion layer for existing panels, buttons, cards, dashboard sections, modals, toast messages, and service workspace reveals.
- Gold ripple/tap feedback on existing interactive controls.
- Subtle orbit animation and premium hover treatment for the existing hero card artwork.
- Floating HASDEO Help AI launcher and chat panel, connected to the existing POST /support/ai endpoint through the existing api() helper.
- AI chat history for the floating assistant, typing state, graceful fallback, and reminder not to share credentials/OTPs.
- prefers-reduced-motion support.

No new database schema or server endpoint was introduced. The floating AI assistant depends on the existing OpenAI server configuration and existing /support/ai endpoint.

Validation performed:
- ZIP integrity checked after packaging.
- `node --check` passed for static/app.js.
- Maven build was not run because Maven is not installed in the packaging environment. Run `mvn clean test package` locally before deployment.

Important: This is an educational banking demo, not a real-money banking/payment system. No deployment was performed. Review and test locally before pushing to GitHub/Render.
