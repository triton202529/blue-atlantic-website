# BA-WEB-05 local release validation

Validation was performed from an isolated copy of the certified worktree at `%TEMP%\ba-web-05-build`, excluding `node_modules`, `.next`, and `.git`.

## Tooling

| Item | Result |
|---|---|
| Local Node.js | v24.14.0 |
| Next.js engine requirement | `>=20.9.0` |
| sharp engine requirement | `>=20.9.0` |
| Owner-observed Vercel Node.js | 24.x, compatible with the declared minimum |
| `npm ci` | Success. 363 packages installed |
| Full install audit | 7 moderate findings, consistent with the deferred development-tooling findings |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` | Exit 0 |
| `npx eslint .` | Exit 0 |
| `npm run build` | Success |
| Isolated production build ID | `OYYpY6gydarQea6hJv9QH` |
| Static generation | 13/13 pages |

The BA-WEB-04D certified local build ID `0w0ukeRaOVwBwVnD0mFRB` remains the owner-review build. A later isolated validation build may produce a different ID.

## Routes on local production server `http://127.0.0.1:3310`

| Route | Status |
|---|---|
| `/` | 200 |
| `/about` | 200 |
| `/companies` | 200 |
| `/technology` | 200 |
| `/contact` | 200 |
| `/legal` | 200 |
| `/robots.txt` | 200 |
| `/sitemap.xml` | 200 |
| unknown route | 404 |

## Content and metadata

- Title: `Blue Atlantic | A Caribbean-born Enterprise Group`
- Slogan present: “Your future looks bright with Blue Atlantic.”
- Canonical: `https://blueatlantic.co`
- Robots: allow `/`, sitemap `https://blueatlantic.co/sitemap.xml`
- Sitemap lists the six public routes on `https://blueatlantic.co`
- Talkledger notice present: “Ready for launch. Not yet publicly available for download.”
- Platform names and availability labels present
- No Talkledger download, app-store, waitlist, or pricing href
- Contact mailto and WhatsApp destination present
- Legal date present: 25 December 2026
- Tracking scripts absent from homepage HTML
- Official Talkledger icon SHA-256: `550F53DD4C24452BCAF3819D6F535B5DA44FB0C2FE530954A4F9C24A1D4E38C8`

## Local security headers

The local production response included the certified application CSP and companion headers. HSTS is not expected on local HTTP.

## Environment

The certified application reads only `NEXT_PUBLIC_SITE_URL` and Vercel-provided `VERCEL_ENV`. `.env.example` documents `NEXT_PUBLIC_SITE_URL=https://blueatlantic.co`. The isolated build succeeded without external credentials.

## Owner-review preview

Port 3200 continued to serve the BA-WEB-04D build `0w0ukeRaOVwBwVnD0mFRB`. The temporary validation server on port 3310 was stopped after checks.
