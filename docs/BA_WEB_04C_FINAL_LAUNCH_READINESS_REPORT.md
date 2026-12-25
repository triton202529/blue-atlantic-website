# BA-WEB-04C Final Launch Readiness and Security Certification

**Classification: `BA_WEB_04C_PARTIALLY_CERTIFIED`**

This phase completed local engineering, security assessment, performance measurement, regression certification and production-deployment preparation. Production deployment is not authorized. Nothing was merged, pushed, deployed, or submitted for indexing. DNS and corporate email records were not changed. BA-WEB-05 was not started.

## Executive summary

| Item | Result |
|---|---|
| Overall classification | `BA_WEB_04C_PARTIALLY_CERTIFIED` |
| Previous classification | `BA_WEB_04B_CERTIFIED_PENDING_OWNER_ACCEPTANCE` |
| Active worktree | `C:\Users\akimw\blueatlantic-04a` |
| Certification branch | `ba-web-04c-final-launch-readiness` |
| Starting commit | `427484e522eb43386f15babb1604e036a1b35b04` |
| Previous production build ID | `Zj5ygjQYN5gi_i8FBYRJd` |
| Isolated 04C production build ID | `dGy5g2uhMD-8VDUgNzRzg` |
| Implementation commit | `7b485209789043540cfbd8a510bd0f5949ab88bb` |
| Final commit | The commit that adds this report and the launch-readiness evidence |
| Local production preview | `http://localhost:3200` |
| Technical readiness for production deployment | Not yet. Required Vercel dashboard verification remains incomplete. |
| Deployment recommendation | Do not deploy from this phase. Owner acceptance, hosting verification and the remaining documented limitations are still required. |

The website design remains frozen except for the authorized Talkledger Ready for Launch presentation. WhatsApp functionality is recorded as owner-verified. Compatible dependency patches were applied. Production `npm audit --omit=dev` now reports zero findings. Desktop Lighthouse performance remains below the 90+ engineering target. Content Security Policy still requires `'unsafe-inline'` for the current static Next.js architecture. Vercel project settings could not be inspected because the Vercel CLI and dashboard access were unavailable.

## Working-tree protection

The original repository `C:\Users\akimw\blueatlantic` remained on `ba-web-04-final-certification` at `276f4ce7c070b0d41b1dce001bfd06068d33a6e0`. Its unrelated working-tree changes were preserved and were not stashed, staged, committed, or deleted:

- `app/companies/page.tsx`
- `app/globals.css`
- `components/PlatformLogo.tsx`
- `lib/platforms.ts`
- `public/brand/ecosystem/talkledger-icon.png`
- nested untracked directory `blueatlantic/`

BA-WEB-04C work was isolated in `C:\Users\akimw\blueatlantic-04a`. The branch was created from certified commit `427484e522eb43386f15babb1604e036a1b35b04`. The working tree was clean before the branch was created. Port 3200 was confirmed to be serving the BA-WEB-04B isolated production build before later replacement.

## Files modified

Implementation:

- `app/companies/page.tsx`
- `app/globals.css`
- `next.config.ts`
- `package-lock.json`

Documentation and evidence:

- `docs/BA_WEB_04C_FINAL_LAUNCH_READINESS_REPORT.md`
- `docs/BA_WEB_05_PRODUCTION_DEPLOYMENT_RUNBOOK.md`
- `docs/ba-web-04c-launch-readiness/`

`package.json`, `lib/platforms.ts`, the official Talkledger icon, homepage Talkledger card, Legal wording and contact destinations were not changed.

## Owner-confirmed WhatsApp functionality

The owner explicitly confirmed that WhatsApp works. That confirmation is recorded as owner-verified functionality and is removed from the outstanding owner-verification requirements.

This phase did not send additional WhatsApp messages. Automated message-delivery testing was not repeated. Link construction remains:

- Display: `+1 (869) 767-2334`
- Destination: `https://wa.me/18697672334`
- Approved prefilled message preserved
- Email destination preserved: `contact@blueatlantic.co`

Owner-confirmed functionality is distinct from automated delivery testing. The local production preview reconfirmed that the approved WhatsApp and email destinations are present and that the WhatsApp URL returns HTTP 200.

## Talkledger presentation refinement

Talkledger remains classified as Ready for Launch.

The Platforms page Ready for Launch section was refined from a half-width product card into a full-width two-column showcase:

- Left column: official Talkledger visual, Ready for Launch status, platform name and subtitle.
- Right column: product description, Key Features and the availability notice.

The capability heading for Talkledger is now **Key features**, which renders as **KEY FEATURES**. The existing verified feature list was preserved:

- Voice recording
- Offline audio recording and playback
- Audio transcription
- Speaker-labeled transcripts
- Transcript search
- Transcript translation
- Audio playback controls
- Recording organization and sharing

No unverified capability was added. The copy does not state that transcription or translation operates offline. Unrelated platform headings remain **Capabilities** for EliteHire Pro and Sentinel, and **Planned capabilities** for Tropicash and Tropicart.

The official Talkledger asset was preserved. SHA-256 remains `550F53DD4C24452BCAF3819D6F535B5DA44FB0C2FE530954A4F9C24A1D4E38C8`. The availability notice remains “Ready for launch. Not yet publicly available for download.” No download button, store link, waitlist, launch date, pricing or unverified claim was added.

The homepage Talkledger card and its approved appearance were preserved.

Before-and-after evidence:

- `docs/ba-web-04c-launch-readiness/talkledger-before-desktop.png`
- `docs/ba-web-04c-launch-readiness/talkledger-before-mobile.png`
- `docs/ba-web-04c-launch-readiness/talkledger-after-desktop.png`
- `docs/ba-web-04c-launch-readiness/talkledger-after-mobile.png`
- `docs/ba-web-04c-launch-readiness/talkledger-after-320.png`
- `docs/ba-web-04c-launch-readiness/talkledger-after-1920.png`
- `docs/ba-web-04c-launch-readiness/home-talkledger-desktop.png`

## Platform availability consistency

`lib/platforms.ts` remains the authoritative availability source.

| Platform | Classification | Homepage | Platforms page |
|---|---|---|---|
| EliteHire Pro | Available Now | Confirmed | Confirmed |
| Sentinel | Available Now | Confirmed | Confirmed |
| Talkledger | Ready for Launch | Confirmed | Confirmed |
| Tropicash | In Development | Confirmed | Confirmed |
| Tropicart | In Development | Confirmed | Confirmed |
| TRITON | Research & Development | Confirmed | Confirmed |

Legal wording from BA-WEB-04B was preserved, including the availability disclosure and TRITON research and financial-services statements. No platform is represented as commercially available unless its classification is Available Now.

## Dependency security assessment

Assessment used the repository npm lockfile. `npm audit fix --force` was not run. No framework replacement, major-version upgrade, or dependency deletion was performed.

### Initial findings

`npm audit` initially reported 15 findings: 9 moderate, 5 high and 1 critical. `npm audit --omit=dev` reported 2 findings: `source-map-js` high and `baseline-browser-mapping` moderate.

Next.js `16.5.3` is the current `latest` release. GitHub advisory search for `next@16.5.3` returned no affecting advisories. The December 2026 Next.js security release patched issues in versions through 16.5.2.

### Applied compatible patches

Compatible transitive updates were applied within existing parent version ranges:

| Package | From | To | Scope |
|---|---|---|---|
| `source-map-js` | 1.2.1 | 1.3.0 | Production transitive, build-time |
| `baseline-browser-mapping` | 2.10.42 | 2.11.46 | Production transitive, build-time |
| `cross-spawn` | 7.0.6 | 7.1.2 | Development tooling |
| `js-yaml` | 4.3.0 | 4.3.3 | Development tooling |
| `browserslist` | 4.28.5 | 4.30.0 | Development or build tooling |
| `brace-expansion` | 1.1.15 and 5.0.7 | 1.1.22 and 5.1.6 | Development tooling |
| `semver` | 6.3.1 and 7.8.5 | 6.3.2 and 7.8.6 | Mostly development; `sharp` already used a patched 7.x line |
| `zod` | 4.4.3 | 4.6.7 | Development tooling |

Direct dependencies `next`, `react` and `react-dom` were not changed.

### Remaining findings

After the compatible patches, `npm audit` reports 7 moderate findings and `npm audit --omit=dev` reports 0 findings.

| Advisory | Package and version | Severity | Path | Exposure | Applicability | Remediation | Disposition |
|---|---|---|---|---|---|---|---|
| GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4 | `minimatch` 10.2.5 | moderate | `eslint-config-next` → `typescript-eslint` → `@typescript-eslint/typescript-estree` → `minimatch` | Development tooling | Not shipped to visitors. Exploitation would require lint tooling to process attacker-controlled glob patterns. | Patched versions begin at `minimatch` 11.0.1 / 11.0.8. No patched 10.x release exists. | Unresolved. Requires a major transitive upgrade and owner authorization. |
| via vulnerable `minimatch` | `@typescript-eslint/typescript-estree` 8.63.0 | moderate | same chain | Development tooling | Same as `minimatch` | Upgrade of the typescript-eslint 8.63 line, currently proposing a `minimatch` major bump | Unresolved with the `minimatch` major upgrade |
| via vulnerable `minimatch` | `@typescript-eslint/parser` 8.63.0 | moderate | same chain | Development tooling | Same as `minimatch` | Same | Unresolved |
| via vulnerable `minimatch` | `@typescript-eslint/type-utils` 8.63.0 | moderate | same chain | Development tooling | Same as `minimatch` | Same | Unresolved |
| via vulnerable `minimatch` | `@typescript-eslint/utils` 8.63.0 | moderate | same chain | Development tooling | Same as `minimatch` | Same | Unresolved |
| via vulnerable `minimatch` | `@typescript-eslint/eslint-plugin` 8.63.0 | moderate | same chain | Development tooling | Same as `minimatch` | Same | Unresolved |
| via vulnerable `minimatch` | `typescript-eslint` 8.63.0 | moderate | same chain | Development tooling | Same as `minimatch` | Same | Unresolved |

The remaining findings are development-tooling issues. They are not applicable as visitor-facing production vulnerabilities. They remain documented and are not suppressed.

A dry run of unscoped `npm audit fix` proposed 28 package changes, including `minimatch` 10.2.5 → 11.0.26. That major transitive upgrade was not applied.

No unresolved applicable critical or high-severity production vulnerability remains.

## Content Security Policy and security headers

The isolated production build returned:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

`frame-src 'none'` was added because the website embeds no frames. Local production headers do not include `Strict-Transport-Security`. HSTS requires production HTTPS and was observed on the current live Vercel host as `max-age=63072000`. That live observation applies to the currently published earlier website, not to a future deployment of this certified source.

### Directive assessment

| Directive | Current value | Assessment |
|---|---|---|
| `default-src` | `'self'` | Appropriate for a same-origin static site |
| `script-src` | `'self' 'unsafe-inline'` | Required by current static Next.js output and JSON-LD |
| `style-src` | `'self' 'unsafe-inline'` | Required by current Next.js inline styles, including `next/image` |
| `img-src` | `'self' blob: data:` | Matches Next.js image guidance |
| `font-src` | `'self'` | Fonts are self-hosted after `next/font` build |
| `connect-src` | `'self'` | No third-party application APIs |
| `frame-src` | `'none'` | Added in this phase; no iframes present |
| `frame-ancestors` | `'none'` | Clickjacking protection, also supported by `X-Frame-Options: DENY` |
| `object-src` | `'none'` | No plugins or object embeds |
| `base-uri` | `'self'` | Restricts base URL injection |
| `form-action` | `'self'` | No forms are present; retained as a restrictive default |

No `unsafe-eval`, wildcard origin or unnecessary external domain is present in the production policy.

### Remaining CSP exceptions

`'unsafe-inline'` remains in `script-src` and `style-src`.

Justification:

- Next.js documentation states that nonce-based CSP requires dynamic rendering, which would disable the current static generation and CDN-cache model.
- Experimental Subresource Integrity can add integrity hashes, but it remains experimental and does not by itself justify a launch-architecture change.
- The production HTML still requires inline scripts for the Next.js runtime and the Organization/WebSite JSON-LD block.
- `next/image` emits inline style attributes.

Residual risk: the current CSP does not provide complete protection against cross-site scripting. The website is not declared fully hardened.

Recommended future remediation: revisit nonce or hash-based CSP only if the owner accepts dynamic rendering, or if a later stable Next.js static-hash solution can remove `'unsafe-inline'` without compromising static delivery.

`upgrade-insecure-requests` was not added to the application policy because local owner review is served over HTTP. Production HTTPS redirection is a hosting responsibility and must be verified after any authorized deployment.

## Production performance certification

Lighthouse was run twice against the isolated production build at `http://localhost:3210`, not against the Next.js development server. These are laboratory measurements, not real-world Core Web Vitals.

Accessibility, Best Practices and SEO scored 100 on every recorded run.

### Desktop

| Route | Pass 1 | Pass 2 | Representative | Target |
|---|---:|---:|---:|---:|
| Home | 71 | 71 | 71 | 90+ |
| About | 67 | 73 | 70 | 90+ |
| Platforms | 69 | 79 | 74 | 90+ |
| Technology | 82 | 84 | 83 | 90+ |
| Contact | 83 | 88 | 86 | 90+ |
| Legal | 86 | 84 | 85 | 90+ |

### Mobile

| Route | Pass 1 | Pass 2 | Representative | Target |
|---|---:|---:|---:|---:|
| Home | 81 | 98 | 98, with pass 1 disclosed | 85+ |
| About | 93 | 97 | 95 | 85+ |
| Platforms | 97 | 99 | 98 | 85+ |
| Technology | 94 | 88 | 91 | 85+ |
| Contact | 98 | 98 | 98 | 85+ |
| Legal | 99 | 96 | 98 | 85+ |

Homepage mobile pass 1 recorded Total Blocking Time of 750 ms and is treated as a contended outlier. Pass 2 recorded 120 ms and performance 98, consistent with the previously certified 97–99 range. Both runs are retained in the evidence.

### Representative metrics from pass 2

| Route | Form | Perf | LCP | FCP | TBT | CLS | Speed Index |
|---|---|---:|---|---|---|---:|---|
| Home | Desktop | 71 | 3.0 s | 0.9 s | 280 ms | 0.000 | 1.1 s |
| About | Desktop | 73 | 2.9 s | 0.8 s | 270 ms | 0.000 | 0.9 s |
| Platforms | Desktop | 79 | 2.1 s | 0.9 s | 260 ms | 0.001 | 1.0 s |
| Technology | Desktop | 84 | 0.9 s | 0.9 s | 320 ms | 0.001 | 1.0 s |
| Contact | Desktop | 88 | 1.9 s | 0.8 s | 140 ms | 0.007 | 0.9 s |
| Legal | Desktop | 84 | 1.0 s | 1.0 s | 310 ms | 0 | 1.0 s |
| Home | Mobile | 98 | 2.0 s | 0.9 s | 120 ms | 0.005 | 0.9 s |
| About | Mobile | 97 | 1.9 s | 0.8 s | 190 ms | 0 | 1.5 s |
| Platforms | Mobile | 99 | 0.9 s | 0.9 s | 130 ms | 0.001 | 0.9 s |
| Technology | Mobile | 88 | 0.9 s | 0.9 s | 470 ms | 0 | 1.0 s |
| Contact | Mobile | 98 | 1.9 s | 0.8 s | 150 ms | 0 | 0.8 s |
| Legal | Mobile | 96 | 0.9 s | 0.9 s | 220 ms | 0 | 0.9 s |

### Cause and remediation

Desktop scores remain below 90. The homepage Largest Contentful Paint element is the approved Calibishie hero photograph. Lighthouse estimated about 120 KiB of avoidable image transfer because the desktop hero is requested at a larger intrinsic size than its displayed box. About and other photographic routes show the same LCP pattern. Shared JavaScript is about 153 KiB transferred, with an estimated 30 KiB unused. Fonts are self-hosted and use `display: swap`. Layout shift is negligible. Pages are statically generated.

No approved photograph, content or visual identity was removed to improve a score. Narrow image-delivery tuning remains available later, but it was not used to chase the laboratory target in this frozen design phase.

Owner acceptance is required if the owner wants to proceed while desktop laboratory performance remains below 90. These measurements must not be represented as production Core Web Vitals.

## Vercel production configuration verification

Vercel CLI and GitHub CLI were not installed. No local `.vercel` directory exists. Dashboard settings could not be inspected. Those items are classified as unverified.

### Publicly verified evidence

| Item | Finding |
|---|---|
| GitHub repository | `triton202529/blue-atlantic-website`, public, default branch `main` |
| GitHub homepage field | `https://blue-atlantic-website.vercel.app` |
| Recent public deployments | Preview deployments by `vercel[bot]` observed on 23 December 2026 |
| Live host | Vercel |
| Live site | Earlier published website titled “Blue Atlantic \| Caribbean Enterprise Infrastructure” |
| Apex HTTPS | HTTP 200 |
| WWW HTTPS | HTTP 307 to `https://blueatlantic.co/` |
| HTTP apex | HTTP 308 to `https://blueatlantic.co/` |
| Intended canonical host from public redirects | Apex `blueatlantic.co` |
| Live HSTS | `max-age=63072000` |
| Nameservers | `ns1.vercel-dns.com`, `ns2.vercel-dns.com` |
| Apex A records | `64.29.17.65`, `64.29.17.1` |
| WWW A records | `216.198.79.65`, `64.29.17.65` |

The live website is not the certified local corporate website. Live headers and metadata must not be treated as certification of this source.

### Email-related DNS, reviewed without change

| Record | Observation |
|---|---|
| MX | `smtp.google.com`, preference 1 |
| DKIM | `google._domainkey.blueatlantic.co` present |
| SPF | No SPF TXT record observed |
| DMARC | No `_dmarc.blueatlantic.co` record observed |
| Other TXT | Two Google site-verification records present; values omitted from this report |

Missing SPF and DMARC are email-operations observations. They were not changed. Any later DNS work must preserve MX, SPF if later added, DKIM and DMARC.

### Unverified Vercel items requiring owner confirmation

1. Correct Vercel account or team.
2. Correct Vercel project connected to `triton202529/blue-atlantic-website`.
3. Intended production branch.
4. Framework preset, root directory, build command, install command and output configuration.
5. Node.js runtime version.
6. Environment-variable names. `NEXT_PUBLIC_SITE_URL` should be `https://blueatlantic.co` if set. Values must not be copied into reports.
7. Production domains for apex and `www`, and the intended canonical redirect.
8. Preview deployment configuration and preview indexing protection.
9. Deployment protection settings.
10. Whether Vercel Analytics or Speed Insights is enabled. The current legal notice states that analytics is not used.
11. Production deployment history and Instant Rollback availability.

## SEO and indexing readiness

The isolated production build, with default production URL `https://blueatlantic.co`, published:

| Page | Title | Canonical |
|---|---|---|
| Home | Blue Atlantic \| A Caribbean-born Enterprise Group | `https://blueatlantic.co` |
| About | About \| Blue Atlantic | `https://blueatlantic.co/about` |
| Platforms | Platforms \| Blue Atlantic | `https://blueatlantic.co/companies` |
| Technology | Technology \| Blue Atlantic | `https://blueatlantic.co/technology` |
| Contact | Contact \| Blue Atlantic | `https://blueatlantic.co/contact` |
| Legal | Legal information \| Blue Atlantic | `https://blueatlantic.co/legal` |

Open Graph images resolve to `https://blueatlantic.co/brand/blue-atlantic-og.png`. Robots allows `/` and references `https://blueatlantic.co/sitemap.xml`. The sitemap includes `/legal`. No localhost URL was present in production-intended metadata. Unknown routes return 404. Favicon and Apple icon remain present.

Preview indexing protection remains implemented through `VERCEL_ENV === "preview"`, which sets robots to disallow and metadata to `noindex, nofollow`. That protection was not re-verified on a live Vercel preview in this phase.

Structured data is limited to Organization and WebSite records using the approved corporate name, URL, email, description and logo. It does not claim financial licenses, investment services, product availability, ownership structure, company size, physical offices or unverified operations.

Public indexing behavior was not changed. Nothing was submitted to Google Search Console or any other indexing service. The currently live site remains indexable and is the earlier published website.

## Legal and privacy configuration alignment

BA-WEB-04B legal wording was preserved, including the last-updated date `25 December 2026`.

The isolated production preview set no cookies, used no `localStorage` or `sessionStorage`, contained no forms, iframes, analytics scripts, advertising pixels or payment flows, and made no unexpected external network requests during the route audit. Fonts and images were served from the local origin.

If a later Vercel configuration enables Analytics, Speed Insights or another collector, that would be inconsistent with the current privacy notice and must be reported rather than silently rewriting the legal text. Final legal wording acceptance remains an owner requirement. This technical certification is not legal advice.

## Regression certification

| Check | Result |
|---|---|
| TypeScript `tsc --noEmit` | Passed |
| ESLint | Passed |
| Automated unit-test script | None. No tests were claimed as passed. |
| Clean isolated `npm ci` | Passed |
| Clean isolated production build | Passed on Next.js 16.5.3 |
| Isolated build location | `C:\Users\akimw\AppData\Local\Temp\ba-04c-build` |
| Isolated build ID | `dGy5g2uhMD-8VDUgNzRzg` |
| Static generation | All public routes prerendered |
| Public routes | `/`, `/about`, `/companies`, `/technology`, `/contact`, `/legal` returned 200 |
| `/robots.txt`, `/sitemap.xml` | 200 |
| Unknown path | 404 |
| Horizontal overflow | None recorded at 320, 375, 390, 768, 1024, 1440 and 1920 |
| Browser console | No errors or warnings recorded |
| axe WCAG 2 A/AA, 2.1 AA and 2.2 AA | No violations on the six public routes |
| Internal and external links | Returned 200 or an accepted redirect |
| Email destinations | `mailto:contact@blueatlantic.co` preserved |
| WhatsApp destinations | Approved `wa.me` links preserved |
| Legal sidebar anchors | Resolved |
| Platform section anchors | Resolved |
| Keyboard skip link | First tab stop; activation reached main content |
| Mobile menu | Present and opened |
| Talkledger icon | Rendered; official checksum unchanged |

Visual comparison against the BA-WEB-04B baseline found the expected Talkledger Ready for Launch layout and Key Features heading. Homepage hero, navigation, footer, Caribbean Roots, Blue Atlantic Technologies, Triton Labs, Contact, Legal, photography and the slogan “Your future looks bright with Blue Atlantic.” remained consistent with the frozen design.

## Outstanding risks and limitations

- Vercel dashboard configuration remains unverified.
- Desktop laboratory performance remains below the 90+ target.
- CSP `'unsafe-inline'` remains required by the current static architecture.
- Seven moderate development-tooling audit findings remain, all tied to `minimatch` 10.2.5 and a required major transitive upgrade.
- HSTS is a production HTTPS hosting header and was not present on the local HTTP preview.
- The live `https://blueatlantic.co` site is still the earlier published website.
- SPF and DMARC records were not observed. Email DNS was not changed.
- Preview indexing protection was not re-verified on a live Vercel preview.
- Legal wording acceptance remains an owner requirement.
- The Legal last-updated date may be finalized at production deployment if the publication date differs.

## Owner decisions required

1. Accept or reject the BA-WEB-04C findings.
2. Complete the Vercel owner-verification checklist.
3. Accept residual CSP `'unsafe-inline'` limitations, or authorize a later hardening phase.
4. Accept desktop laboratory performance below 90, or authorize later performance work that does not compromise the approved design.
5. Authorize or defer the `minimatch` 11 major transitive upgrade.
6. Accept the preserved Legal wording and last-updated date, or separately authorize a date change.
7. Decide whether missing SPF and DMARC should be handled as a separate email-operations task.
8. Grant or withhold explicit production deployment authorization.
9. Separately authorize search indexing after a successful production deployment, if desired.

## Production deployment prerequisites

BA-WEB-05 must not start until the owner accepts this certification outcome and explicitly authorizes production deployment. The deployment runbook is `docs/BA_WEB_05_PRODUCTION_DEPLOYMENT_RUNBOOK.md`. That runbook was not executed.

## Completion boundary

Only authorized BA-WEB-04C changes and documentation were prepared locally on `ba-web-04c-final-launch-readiness`. The branch was not merged into `main`. Nothing was pushed or deployed. DNS was not changed. Analytics was not enabled. The website was not submitted for indexing. Talkledger was not published. BA-WEB-05 was not started.

Owner acceptance is required before any later production step.
