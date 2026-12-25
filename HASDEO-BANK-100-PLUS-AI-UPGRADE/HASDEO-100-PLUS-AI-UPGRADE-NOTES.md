# HASDEO BANK — 100+ Services & Help AI Upgrade

## What changed
- Added a 100-item educational banking service catalogue across 10 categories. The existing 12 service workspaces and the core account actions remain in place.
- Added a service search field to the signed-in dashboard.
- Added working educational calculators for EMI, simple interest, compound interest, FD/RD illustrations, savings targets, budget surplus, debt-to-income, inflation impact and shared-expense splitting.
- Added practical checklists and guides for account setup, statements, transfer issues, card/payment safety, digital banking security, documents, budgeting and support.
- Improved HASDEO Help AI with a built-in knowledge fallback for common demo banking issues. If the OpenAI API is unavailable, the built-in guidance still answers instead of leaving the chat blank.
- Full conversational AI still requires a valid server-side `OPENAI_API_KEY`. The default model is `gpt-4.1-mini`; `OPENAI_MODEL` can override it with a model enabled for the owner's API project.
- Added creator credit for Alok Pandey in the About section, footer, SEO metadata and structured data.
- Preserved the existing navy/gold design and existing Spring Boot, database, login, dashboard, transaction, owner and backup flows.

## Important limitations
This remains an educational simulation, not a licensed bank. The 100 services do not connect to external bank, payment, credit bureau, identity or government systems. Calculators produce estimates only. Never enter real bank credentials, PIN, OTP, CVV, Aadhaar or full card details.

## Before deploying
1. Extract the ZIP.
2. Run `mvn clean test package` using JDK 17 and Maven 3.9+.
3. Deploy using the existing Render Docker configuration.
4. For full generative AI, set `OPENAI_API_KEY` privately in Render Environment and redeploy. Do not place it in source code or GitHub.
5. After deployment, test login, core demo transactions, service search, several calculators and Help AI.
