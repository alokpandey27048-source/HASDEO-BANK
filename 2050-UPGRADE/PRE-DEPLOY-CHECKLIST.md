# Pre-deployment checklist

## Local checks
- [ ] JDK 17 available
- [ ] Maven available
- [ ] `mvn clean test package` succeeds
- [ ] `node --check src/main/resources/static/app.js` succeeds
- [ ] No credentials or `.env` file included in the ZIP/repository
- [ ] Original logo/card artwork and CSS load correctly
- [ ] Public landing page and navigation work
- [ ] Customer signup/login/logout work with demo data
- [ ] Admin login/logout and owner-only routes work
- [ ] Deposit/withdraw/transfer demo flows preserve transaction consistency
- [ ] Account insights show an honest unavailable state when third-party APIs fail
- [ ] Support form and AI unavailable/configured states work
- [ ] Backup status and manual backup flow are tested in the configured Docker environment

## Staging checks
- [ ] Staging database is separate from production
- [ ] Production database backup is verified
- [ ] Mobile and desktop layouts checked
- [ ] Keyboard navigation and reduced-motion preference checked
- [ ] Unauthorized customer requests cannot access owner endpoints
- [ ] Logs and browser responses do not expose secrets
- [ ] Rollback deployment is available

## Production
- [ ] Render environment variables reviewed privately
- [ ] `COOKIE_SECURE=true` on HTTPS deployment
- [ ] AI key and Google credentials are server-side only
- [ ] No real customer financial credentials are collected
- [ ] Release and database changes documented
