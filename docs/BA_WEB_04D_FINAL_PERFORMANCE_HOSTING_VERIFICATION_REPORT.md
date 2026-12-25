# BA-WEB-04D Final Performance Optimization and Hosting Verification

**Classification: `BA_WEB_04D_CERTIFIED_WITH_DOCUMENTED_LIMITATIONS`**

This phase investigated the BA-WEB-04C laboratory performance results, applied narrowly scoped image-delivery improvements, reconfirmed security and regression status, and prepared hosting verification for owner acceptance. Production deployment is not authorized. Nothing was merged, pushed, deployed, or submitted for indexing. DNS and corporate email records were not changed. BA-WEB-05 was not started.

## Executive summary

| Item | Result |
|---|---|
| Overall classification | `BA_WEB_04D_CERTIFIED_WITH_DOCUMENTED_LIMITATIONS` |
| Previous classification | `BA_WEB_04C_PARTIALLY_CERTIFIED` |
| Active worktree | `C:\Users\akimw\blueatlantic-04a` |
| Certification branch | `ba-web-04d-final-performance-hosting-verification` |
| Starting commit | `78de3d65076afc6e3ae934b796283421c24d7dd7` |
| Implementation commit | `f7f9df8d8ff41cddcfa0dc5f6d528fd78df7ca74` |
| Final commit | The commit that adds this report and the verification evidence |
| Isolated 04D production build ID | `0w0ukeRaOVwBwVnD0mFRB` |
| Local production preview | `http://localhost:3200` |
| Performance targets | Met on all six public routes after three desktop and three mobile runs |
| Technical readiness to proceed to BA-WEB-05 | Yes, subject to owner acceptance, Vercel dashboard verification and separate deployment authorization |
| Deployment authorization | Not granted |

The website is technically suitable to proceed to the controlled deployment process. Remaining limitations are documented and are not silent waivers. Vercel dashboard settings were not independently verified because CLI and dashboard access were unavailable. Hobby commercial-use eligibility remains a separate provider risk. CSP still requires `'unsafe-inline'`.

## Working-tree protection

The original repository `C:\Users\akimw\blueatlantic` remained on `ba-web-04-final-certification` with its unrelated Talkledger working-tree changes preserved:

- `app/companies/page.tsx`
- `app/globals.css`
- `components/PlatformLogo.tsx`
- `lib/platforms.ts`
- `public/brand/ecosystem/talkledger-icon.png`
- nested untracked directory `blueatlantic/`

BA-WEB-04D work was isolated in `C:\Users\akimw\blueatlantic-04a`. The branch was created from certified commit `78de3d65076afc6e3ae934b796283421c24d7dd7`.

## Files modified

Implementation:

- `next.config.ts`
- `components/PlatformLogo.tsx`
- `app/page.tsx`
- `app/about/page.tsx`
- `app/contact/page.tsx`

Documentation and evidence:

- `docs/BA_WEB_04D_FINAL_PERFORMANCE_HOSTING_VERIFICATION_REPORT.md`
- `docs/BA_WEB_05_PRODUCTION_DEPLOYMENT_RUNBOOK.md`
- `docs/ba-web-04d-performance-hosting-verification/`

Legal wording, platform classifications, Talkledger showcase, contact destinations, original photography and the official Talkledger icon were not changed.

## Performance investigation

BA-WEB-04C recorded desktop laboratory scores of 67–88 and attributed the shortfall mainly to photographic hero LCP. BA-WEB-04D re-examined those reports before changing the application.

The 04C desktop runs used a 1440×900 desktop screen, but the Lighthouse configuration retained the default mobile throttling: Slow 4G and 4× CPU slowdown. The 04C mobile runs used the same mobile throttling on a smaller screen, so they downloaded smaller hero images. That configuration difference, not photography alone, explains why the published desktop scores were consistently weaker than the mobile scores.

A corrected baseline was then taken against the isolated BA-WEB-04C production build `dGy5g2uhMD-8VDUgNzRzg`, using official Lighthouse 13.9.1 desktop and mobile configurations, Microsoft Edge 159.0.4402.78, and simulated throttling. Hardware was an AMD Ryzen 3 3200U with 6 GB RAM. No concurrent certification workload was run during measurement.

Corrected baseline, one controlled pass:

| Route | Desktop | Mobile |
|---|---:|---:|
| Home | 100 | 93 |
| About | 100 | 97 |
| Platforms | 100 | 100 |
| Technology | 100 | 99 |
| Contact | 100 | 98 |
| Legal | 100 | 96 |

Under the correct desktop configuration, the unoptimized 04C build already scored 100. The earlier desktop shortfall was therefore not evidence that the approved design could not meet the 90+ desktop target.

Remaining genuine delivery issues were still present:

- Full-bleed heroes used `sizes="100vw"`, so a 1350–1440 px desktop viewport requested a 1920 px derivative.
- Shared platform-logo `sizes` overstated some displays and understated the largest Sentinel and Tropicash displays.
- Contact and About supporting-image `sizes` did not match measured display widths.
- Next.js served WebP only.
- Shared JavaScript remained about 153 KiB transferred, with about 30 KiB unused. `SiteHeader` remains the only client component because the mobile menu requires it.
- Fonts are self-hosted with `display: swap`. Layout shift was negligible. Pages remained statically generated.

## Optimizations implemented

Only evidence-supported image-delivery changes were made:

- Added `1440` and `1536` to Next.js `deviceSizes`.
- Enabled AVIF with WebP fallback.
- Corrected platform-logo `sizes` to measured display widths.
- Corrected Contact, About and homepage supporting-image `sizes`.

No photograph was removed. No paid service, analytics, framework upgrade or architectural rewrite was introduced. CSP was not changed.

## Image optimization results

Homepage desktop Lighthouse image transfer fell from 320,810 B to 136,154 B. The Calibishie hero request fell from WebP `w=1920` at 214,341 B to AVIF `w=1440` at 78,130 B. About hero transfer similarly fell from 205,318 B to 87,849 B. Contact hero transfer fell from 54,318 B to 34,118 B, with `sizes` corrected so the 1920 px layout is no longer underserved.

Original source files and attribution were retained. Full inventory: `docs/ba-web-04d-performance-hosting-verification/image-optimization-inventory.md`.

## Final laboratory performance

Three controlled desktop and three controlled mobile runs were recorded for each public route against isolated build `0w0ukeRaOVwBwVnD0mFRB`. No unfavorable run was discarded. No run was classified as invalid.

### Desktop performance

| Route | Pass 1 / 2 / 3 | Median | Min–max | Target |
|---|---|---:|---|---:|
| Home | 100 / 100 / 100 | 100 | 100–100 | 90+ |
| About | 100 / 100 / 100 | 100 | 100–100 | 90+ |
| Platforms | 100 / 100 / 100 | 100 | 100–100 | 90+ |
| Technology | 100 / 100 / 100 | 100 | 100–100 | 90+ |
| Contact | 100 / 100 / 100 | 100 | 100–100 | 90+ |
| Legal | 100 / 100 / 100 | 100 | 100–100 | 90+ |

### Mobile performance

| Route | Pass 1 / 2 / 3 | Median | Min–max | Target |
|---|---|---:|---|---:|
| Home | 99 / 99 / 100 | 99 | 99–100 | 85+ |
| About | 99 / 100 / 96 | 99 | 96–100 | 85+ |
| Platforms | 100 / 100 / 100 | 100 | 100–100 | 85+ |
| Technology | 99 / 96 / 96 | 96 | 96–99 | 85+ |
| Contact | 94 / 92 / 99 | 94 | 92–99 | 85+ |
| Legal | 97 / 100 / 100 | 100 | 97–100 | 85+ |

Accessibility, Best Practices and SEO scored 100 on every final run.

Representative median laboratory metrics from the final runs:

| Route | Form | LCP | FCP | TBT | CLS max | Speed Index | TTFB |
|---|---|---:|---:|---:|---:|---:|---:|
| Home | Desktop | 502 ms | 259 ms | 7 ms | 0.0002 | 379 ms | 7 ms |
| About | Desktop | 478 ms | 230 ms | 5 ms | 0.0002 | 349 ms | 4 ms |
| Platforms | Desktop | 458 ms | 258 ms | 6 ms | 0.001 | 302 ms | 5 ms |
| Technology | Desktop | 257 ms | 257 ms | 0 ms | 0.0002 | 322 ms | 5 ms |
| Contact | Desktop | 365 ms | 225 ms | 2 ms | 0 | 324 ms | 4 ms |
| Legal | Desktop | 255 ms | 255 ms | 0 ms | 0 | 308 ms | 6 ms |
| Home | Mobile | 1522 ms | 918 ms | 101 ms | 0 | 918 ms | 5 ms |
| About | Mobile | 1445 ms | 770 ms | 97 ms | 0.0143 | 1453 ms | 6 ms |
| Platforms | Mobile | 918 ms | 918 ms | 76 ms | 0 | 918 ms | 6 ms |
| Technology | Mobile | 917 ms | 917 ms | 219 ms | 0 | 917 ms | 4 ms |
| Contact | Mobile | 1448 ms | 773 ms | 249 ms | 0.0307 | 1077 ms | 4 ms |
| Legal | Mobile | 915 ms | 915 ms | 75 ms | 0 | 1261 ms | 6 ms |

Contact mobile pass 2 scored 92, lower than the corrected baseline contact mobile score of 98, because Total Blocking Time reached 355 ms on that run. The three-run minimum remained above 85. The result is retained.

These are laboratory measurements. They are not real-world Core Web Vitals certification.

Corrected-baseline versus final comparison must not be described as recovering the published 04C desktop scores of 67–88. Those published desktop scores used mobile throttling. The valid comparison is corrected baseline against final optimized results.

## Visual preservation

The approved design, photography, Talkledger showcase, Legal wording and slogan were preserved. Screenshot comparison against BA-WEB-04C found no material visual difference. See `docs/ba-web-04d-performance-hosting-verification/visual-comparison.md`.

## Security and CSP

Production `npm audit --omit=dev` reported zero findings. Full `npm audit` reported seven moderate development-tooling findings, all associated with `minimatch`. The minimatch 11 major upgrade remains deferred. No forced audit fix was applied.

The CSP remains:

`default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`

Inline scripts are required by the current static Next.js App Router output, including JSON-LD and flight payloads. Inline style attributes are required by `next/image` fill positioning and approved `object-position` crops. A nonce architecture would require dynamic rendering. Next.js hash/SRI support is experimental and was not introduced. The application is not fully hardened.

Local production responses do not include HSTS. Production HTTPS HSTS for this release remains outstanding until an authorized hosted deployment exists.

## Hosting verification

Vercel CLI and GitHub CLI were not installed. No local `.vercel` directory exists. Dashboard settings could not be inspected.

Owner-supplied screenshots remain classified as owner-supplied observations, not independently verified current configuration.

Public checks, without DNS changes:

- Apex HTTPS returned 200 from Vercel.
- `www` HTTPS redirected to the apex.
- HTTP redirected to HTTPS.
- Live HSTS remained `max-age=63072000`.
- The live site remains the earlier published website.
- Nameservers remained `ns1.vercel-dns.com` and `ns2.vercel-dns.com`.
- MX remained `smtp.google.com`.
- DKIM remained present.
- SPF and DMARC were not observed. This is not proof that the records do not exist.

Owner checklist: `docs/ba-web-04d-performance-hosting-verification/owner-dashboard-checklist.md`.

## Domain, SEO, legal and regression

Preserved:

- `blueatlantic.co`
- `contact@blueatlantic.co`
- `+1 (869) 767-2334`
- `https://wa.me/18697672334`
- Platform classifications in `lib/platforms.ts`
- Talkledger Ready for Launch presentation
- Legal last-updated date 25 December 2026
- Absence of analytics, cookies and unexpected third-party requests

Regression against the isolated production build:

- Clean isolated `npm ci` and production build succeeded.
- TypeScript and ESLint passed.
- All 13 app routes were statically generated.
- Public routes returned 200. Unknown route returned 404.
- No console errors, hydration errors, layout overflow, axe violations or failed internal links.
- Keyboard focus was visible. Skip link and mobile menu worked.
- Canonical, Open Graph, robots and sitemap used `https://blueatlantic.co`.
- No unit-test script exists in `package.json`. Unit-test certification is not claimed.

## Remaining limitations

Nonblocking and deferrable:

- CSP `'unsafe-inline'` for scripts and styles.
- Seven moderate development-tooling `minimatch` findings.
- Shared JavaScript unused-byte estimate of about 30 KiB.
- Local laboratory measurement limits on a 6 GB workstation.
- SPF and DMARC observation, reserved for later email verification.
- Production HSTS and hosted header verification for this release, which require a hosted deployment.

Required before production deployment, but not further development:

- Owner Vercel dashboard verification.
- Owner acceptance of this classification and Legal wording.
- Separate production deployment authorization.

Provider eligibility remains separate: Vercel Hobby commercial-use restriction is unresolved. Retaining Hobby does not establish that commercial hosting is permitted.

## Deployment readiness

The website is technically ready to proceed to BA-WEB-05 after owner acceptance and dashboard verification. Remaining limitations are genuine constraints, but they are not code-level deployment blockers if the owner accepts them. Further development is not required before production deployment. Production deployment has not been authorized.

Mandatory before deployment: owner acceptance, Vercel verification, rollback identification, and explicit deployment authorization.

Optional later work: nonce or stable hash CSP, deferred minimatch upgrade, hosted performance measurement, and corporate email authentication review.

## Evidence

- `docs/ba-web-04d-performance-hosting-verification/`
- `docs/ba-web-04d-performance-hosting-verification/measurements/`
- Owner-review preview: `http://localhost:3200`

## Recommended next action

The owner should review the local 04D preview, complete the Vercel dashboard checklist, and decide whether to accept this classification. BA-WEB-05 must not start until separate production deployment authorization is granted.
