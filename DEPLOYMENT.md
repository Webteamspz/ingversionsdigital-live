# Hostinger Web Hosting Deployment

The site is static. GitHub Actions builds it and copies `dist/` to the Hostinger **web hosting**
plan over SSH (`rsync`). Nothing is built on the host, so a failed build never touches the site.
It ran in Docker on a VPS until 17 December 2026; the copies there are stopped. `Dockerfile`,
`nginx.conf` and `docker-compose.*.yml` are kept only as the way back until that VPS is
cancelled, and no longer take part in a deploy. DNS is in Cloudflare (proxied, SSL mode Full).

## Branches

- Push to `stage` deploys `staging.ingversionsdigital.com`
- Push to `production` deploys `ingversionsdigital.com` and `www.ingversionsdigital.com`
- Before deploying, the `check` job runs `npm test`, `npm run lint`, the repo rules (no committed `graphify-out/`, no `clamp()` in CSS, no analytics in `index.html`) and the build. A failure stops the deploy. It also runs on pull requests into `dev`, `stage` and `production`.
- The `deploy` job stops if a production build lost the GTM / Clarity IDs, or if the staging login list is empty. Some GitHub runners cannot reach Hostinger; the job then hands over to a fresh runner (`deploy-2` to `deploy-4`), so skipped or extra deploy jobs in a run are normal. After the copy it asks the hosting server for `/healthz.txt` (the deployed commit) and a few pages, and fails if the new version is not served.
- Pull requests into `production` also run `guard-production`, which fails if the merge would change production-only files, or add or update `docs/DEVELOPER_GUIDE.md`, `docs/site-docs/` or the `graphify-out/` ignore rule. Add the `allow-protected-files` label to let an intended production-only file change through; the docs rule has no override.

## GitHub Settings

Repository secrets:

```txt
WEBHOST_SSH_KEY       private key; its public half is in hPanel -> Advanced -> SSH Access
STAGING_USERS_JSON    staging logins, {"username":"password"}
```

Repository variables:

```txt
WEBHOST_SSH_HOST          IP address of the web hosting
WEBHOST_SSH_PORT          65002
WEBHOST_SSH_USER          hosting account username
WEBHOST_KNOWN_HOSTS       output of: ssh-keyscan -p 65002 -t ed25519 <host>
WEBHOST_PATH_PRODUCTION   .../domains/ingversionsdigital.com/public_html
WEBHOST_PATH_STAGING      .../domains/ingversionsdigital.com/public_html/staging
```

The plan (Single Web Hosting) holds one website, so staging is a subdomain whose folder sits
inside the live site. The live deploy skips that folder, and `hosting/htaccess` answers 404 for
`ingversionsdigital.com/staging`.

**A deploy deletes every file on the host that is not in `dist/`** (except `.well-known/` and
`staging/`). Never put files in `public_html` by hand; keep backups outside it.

## Build Modes

Production uses `npm run build:production`, staging uses `npm run build:staging` with
`VITE_APP_ENV=staging`. Public values such as `VITE_GTM_ID` and `VITE_CLARITY_ID` are set in the
build steps of `.github/workflows/deploy.yml`, so check there if analytics stop working.

Use this helper when adding staging-only behavior:

```js
import { stagingFeaturesEnabled } from "../config/deploy";

if (stagingFeaturesEnabled) {
  // staging-only code
}
```

Adjust the relative import path based on the component file location.
`VITE_DEPLOY_ENV` and `VITE_ENABLE_STAGING_FEATURES` are optional overrides read in
`src/config/deploy.js`; no tracked `.env.*` file sets them (real `.env` files are gitignored).

The contact form needs no build value: it writes to Firestore (project `ingversions-digital`,
default in `src/utils/submitLead.js`), so check the Firestore rules in the Firebase console if
submissions fail.

## Server rules: `hosting/htaccess`

The workflow copies `hosting/htaccess` to the site root as `.htaccess`. It travels from `stage` to
`production` like any other code. It does these jobs:

- Serves `/pricing` from `pricing.html`, and so on. A page exists exactly when
  `scripts/prerender.mjs` wrote its file, so **a new route needs no change here**, and everything
  else is a real `404` with `404.html`.
- Redirects `www` to the main domain, http to https, and old addresses to their new pages.
- Sends the security headers. The Content-Security-Policy lists every outside domain the site may
  call: add a new one there or the browser will block it.
- Caches hashed assets for a year; pages are checked on every visit.

## Cloudflare DNS

```txt
A      ingversionsdigital.com          <web hosting IP>        Proxied
A      staging                         <web hosting IP>        Proxied
CNAME  www                             ingversionsdigital.com  Proxied
```

Do not touch the Microsoft 365 records (MX, TXT, autodiscover, DKIM); email depends on them.
The hosting's own SSL certificate must be valid too, because Cloudflare connects to it over https:
hPanel -> Security -> SSL.
