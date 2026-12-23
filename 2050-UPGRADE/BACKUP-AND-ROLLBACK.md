# Backup, testing, and rollback procedure

1. Do not test schema changes against the only production database.
2. Take a fresh Neon/PostgreSQL backup before any backend or entity change.
3. Verify that the backup can be restored to a separate temporary database.
4. Deploy to a staging service with staging environment variables.
5. Run the smoke-test checklist in `PRE-DEPLOY-CHECKLIST.md`.
6. Deploy production only after staging passes.
7. If a release fails, roll the Render service back to the last known-good deployment.
8. Restore the database only when a tested restore plan says it is necessary; do not blindly restore an old snapshot over newer production data.

## Secrets
Never commit `.env`, database passwords, admin passwords, API keys, OAuth refresh tokens, service-account JSON, mail app passwords, or real customer data. Keep these only in a secure local secret store or hosting environment variables.
