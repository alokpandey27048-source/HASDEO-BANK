# HASDEO BANK 2050 — Consolidated Base Package

This archive is based on the uploaded `HASDEO-BANK-MY-ACCOUNT-INSIGHTS-CONTRAST-FIX(1).zip`.

- The supplied application source and assets are retained as the baseline.
- The `2050-UPGRADE` folder adds the master upgrade blueprint, backup/rollback guidance, deployment checklist, and a Windows PowerShell preflight script.
- This archive is **not a claim that every proposed 2050 feature has already been implemented**. The blueprint divides the larger upgrade into testable phases so the live site and database are not put at risk.
- The application remains an educational banking simulation, not a real bank.

## Before using
1. Extract the ZIP.
2. Open the `signup_login_work` folder in VS Code.
3. Read `README.txt` and `2050-UPGRADE/HASDEO-BANK-2050-UPGRADE-PLAN.md`.
4. Back up the database before any code/schema upgrade.
5. Run `.\2050-UPGRADE\VERIFY-BUILD.ps1` in PowerShell after installing Java 17, Maven, and Node.js.
6. Do not deploy unless the build and staging checks pass.

The current packaging environment has Node.js available and the existing `app.js` syntax check passes. Maven is not installed in this environment, so a Java/Maven build and live Render deployment have not been verified here.
