# BA-WEB-04A Predeployment Closeout and Launch Authorization Preparation

**Classification: `BA_WEB_04A_PREDEPLOYMENT_CLOSEOUT_COMPLETE_WITH_CONDITIONS`**

The owner approved the website’s visual design and authorized predeployment closeout. Production deployment is not authorized. Nothing was merged, pushed, deployed, promoted, or submitted for indexing. DNS was not changed. BA-WEB-05 was not started.

## Executive summary

| Item | Result |
|---|---|
| Overall classification | `BA_WEB_04A_PREDEPLOYMENT_CLOSEOUT_COMPLETE_WITH_CONDITIONS` |
| Certified baseline | Branch `ba-web-04-final-certification` at `276f4ce7c070b0d41b1dce001bfd06068d33a6e0` |
| Previous classification | `BA_WEB_04_CERTIFIED_WITH_NONBLOCKING_LIMITATIONS` |
| Closeout branch | `ba-web-04a-predeployment-closeout` |
| Isolated worktree | `C:\Users\akimw\blueatlantic-04a` |
| Starting commit | `276f4ce7c070b0d41b1dce001bfd06068d33a6e0` |
| Implementation commit | `5a31d2b28c57e6a3dcf896e8a64a710ecaac102e` |
| Final commit | The commit that adds this report and the closeout evidence |
| Local production preview | `http://localhost:3200` |
| Closeout build ID | `aPFtdM0iVbasaPDVse1VA` |
| Deployment recommendation | Technically suitable for a later controlled production deployment after the owner conditions in this report are satisfied. Do not deploy from this phase. |

The approved design freeze was preserved. Home, About, Platforms, Technology, Contact, navigation, footer, photography, colors, typography, platform logos, Triton Labs presentation, TRITON showcase, WhatsApp integration, and the homepage closing statement remain the BA-WEB-04 baseline. The slogan remains “Your future looks bright with Blue Atlantic.”

Material engineering work completed in this phase:

- The Legal page was expanded into an initial corporate website legal information page.
- The incomplete “Coming Soon” wording was removed from the Legal page.
- Talkledger’s uncommitted Ready-for-launch edits were inspected and left uncommitted.
- WhatsApp and email link construction were reconfirmed without sending a message.
- Dependency, CSP, hosting, DNS, SEO, and regression checks were completed.
- A production-mode owner preview was served on port 3200.

The website is not ready for unsupervised launch. Owner acceptance of the Legal page, confirmation of WhatsApp delivery, a Talkledger decision, Vercel production-configuration confirmation, and acceptance of residual security and performance limitations are still required.

## Working-tree protection

The original repository `C:\Users\akimw\blueatlantic` remained on `ba-web-04-final-certification` at the certified commit. Its unrelated working-tree changes were preserved and were not stashed, staged, committed, or deleted:

- `app/companies/page.tsx`
- `app/globals.css`
- `components/PlatformLogo.tsx`
- `lib/platforms.ts`
- `public/brand/ecosystem/talkledger-icon.png`
- nested untracked directory `blueatlantic/`

BA-WEB-04A work was isolated in `C:\Users\akimw\blueatlantic-04a`. Certified ancestry was verified: `1976d1063c03f2a26a651c29dbd7785126a2f43d` and `276f4ce7c070b0d41b1dce001bfd06068d33a6e0` are ancestors of the closeout branch. The Legal page implementation is `5a31d2b28c57e6a3dcf896e8a64a710ecaac102e`.

## Legal readiness

### Content added

The Legal page now contains initial website notices covering:

- About this page
- Informational website / terms of use
- Permitted website use and prohibited misuse
- Intellectual property
- Accuracy and availability
- External websites and third-party links
- Platform availability
- No regulated financial services
- Research, technology services and TRITON
- Privacy notice
- Contact communications
- Limitations of liability, subject to applicable law
- Approved corporate contact information
- Photograph attribution

The page keeps the existing corporate layout: navy page introduction, section index, readable typography, and restrained spacing. No photography or promotional content was added to the Legal page.

### Existing disclosures preserved

The following certified disclosures were retained and aligned with the current public status labels:

- The website is informational and does not create a contract, guarantee, offer, or advisory relationship.
- Blue Atlantic Inc. is not presented as a licensed bank, brokerage, investment manager, or regulated financial institution.
- Platforms in development or research are not commercially available.
- Separate platform terms may apply later.
- Future services may require separate approvals or operational readiness.
- TRITON remains an internal research and intelligence system, not commercially available, with no public trading access, and not an investment, brokerage, or advisory service.
- Required Creative Commons photograph credits remain published.

### Privacy practices verified

Source inspection and the production preview found:

- No contact form, account creation, checkout, or user dashboard
- No analytics, advertising pixels, or third-party tracking scripts
- No application use of cookies, `localStorage`, or `sessionStorage`
- No `Set-Cookie` header on the local production preview
- Fonts and images served from the website
- Contact by `mailto:` and WhatsApp links only

The privacy notice distinguishes this corporate website from separate Blue Atlantic platforms. It states that visitors may contact the company voluntarily by email or WhatsApp, and that those external services may apply their own privacy practices. It also states that hosting infrastructure may process technical request information. No retention period, privacy officer, regulatory registration, or data-processing agreement was invented.

### Photography attribution status

Displayed photographs were checked against `docs/BA_WEB_03_PHOTOGRAPHY_REGISTER.md`:

| Photograph | Page | License | Public credit |
|---|---|---|---|
| Calibishie (Dominica), Hans Hillewaert | Home | CC BY-SA 3.0 | Required and retained |
| Auf dem Indian River, Kay von der Küste | Home | CC BY 4.0 | Required and retained |
| Pointe Baptiste, Dominica 001, Postdlf | About | CC BY-SA 3.0 | Required and retained |
| Hampstead Beach (Dominica), Hans Hillewaert | Contact | CC BY-SA 3.0 | Required and retained |
| Fort Shirley, Dominica, 2026, CareAhLine | About | CC0 1.0 | Public credit not required; noted on the Legal page |

Unresolved photography items:

- CC0 declarations remain self-declared by the uploader and were not independently re-adjudicated.
- The photography register records that no owner-supplied original Portsmouth photograph was found.

No required credit was removed. No permission was fabricated.

### Owner review requirements

The Legal page is an initial corporate website legal framework. It has not been reviewed by an attorney. It does not claim comprehensive regulatory compliance. It must not be treated as published production legal content until the owner accepts it and, where appropriate, obtains qualified legal review.

### Outstanding legal questions

These items were intentionally left unpublished because they were not approved or verified:

- Registered office address
- Company registration number
- Governing law or exclusive jurisdiction
- Named legal representative
- Privacy officer
- Data-retention periods
- Jurisdiction-specific consumer, privacy, cookie, or commercial-disclosure statutes
- Platform-specific terms, privacy notices, and service agreements

## Contact readiness

| Item | Verified value |
|---|---|
| Email | `contact@blueatlantic.co` |
| WhatsApp display | `+1 (869) 767-2334` |
| International destination | `18697672334` |
| Endpoint | `https://wa.me/18697672334` |
| Encoded URL | `https://wa.me/18697672334?text=Hello%20Blue%20Atlantic%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20services%20or%20discuss%20a%20potential%20business%20opportunity.` |

Verified without sending a message:

- Contact page email and WhatsApp links
- Footer email and WhatsApp links
- Legal page contact links
- Inquiry-specific `mailto:` subjects, including technology, research, and corporate inquiries
- Accessible WhatsApp names that include “opens WhatsApp in a new tab”
- `https://wa.me/...` returned HTTP 200 when requested as a link destination
- Desktop presentation of the Contact page and footer

Mobile link compatibility was checked by inspecting the same hrefs in the production HTML. Actual handset opening of WhatsApp was not performed.

Actual WhatsApp account ownership and message delivery remain pending until the owner confirms them. Previously confirmed email destinations were preserved. No email or WhatsApp message was sent automatically.

### Owner verification checklist

1. Open `http://localhost:3200/contact` on desktop.
2. Confirm the email link opens a draft to `contact@blueatlantic.co` and do not send it unless separately intended.
3. Confirm each inquiry subject matches the visible inquiry label.
4. Open the Contact page WhatsApp link and confirm it targets `+1 (869) 767-2334` with the approved prefilled message. Do not send unless the owner chooses to test delivery.
5. Repeat the WhatsApp check from the global footer.
6. Repeat the WhatsApp check on a mobile device if available.
7. Confirm that a test message, if the owner chooses to send one, is received by the intended Blue Atlantic WhatsApp account.

## Security readiness

### Dependency vulnerability findings

`npm audit` reported 15 findings: 9 moderate, 5 high, and 1 critical. `npm audit --omit=dev` reported 2 findings. No dependency was changed. `npm audit fix --force` was not run. `npm audit fix` was not applied because a dry run proposed 28 package changes, including a minimatch major-version bump.

| Package | Installed | Severity | Advisory | Path | Classification | Reachable in deployed site? |
|---|---|---|---|---|---|---|
| `baseline-browser-mapping` | 2.10.42 | moderate | GHSA-w5vr-8v7q-w6rv | `next` → `baseline-browser-mapping` | Production transitive, build-time | No visitor runtime path identified |
| `source-map-js` | 1.2.1 | high | GHSA-68fv-2mgg-jv7q | `@tailwindcss/postcss` / `postcss` → `source-map-js` | Production transitive, build-time | No visitor runtime path identified |
| `cross-spawn` | 7.0.6 | critical | GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f | `eslint` → `cross-spawn` | Development tooling | Not shipped to visitors; relevant to local Windows lint/tooling |
| `brace-expansion` | 1.1.15 and 5.0.7 | high | GHSA-3jxr-9vmj-r5cp and related DoS advisories | ESLint / typescript-eslint | Development tooling | Not shipped to visitors |
| `browserslist` | 4.28.5 | high | GHSA-c83g-rgw3-j3cx, GHSA-73wf-gq98-2v4g | ESLint React hooks / Babel helper | Development or build tooling | Not a visitor runtime path |
| `js-yaml` | 4.3.0 | high | GHSA-5p4m-2wfm-xmqj, GHSA-2883-xcg3-v3hh | `eslint` → `@eslint/eslintrc` | Development tooling | Not shipped to visitors |
| `minimatch` | 3.1.5 and 10.2.5 | moderate | GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4 | ESLint / typescript-eslint | Development tooling | Not shipped to visitors |
| `semver` | 6.3.1 and 7.8.5 | moderate | GHSA-rfgr-cjwv-66j6 | ESLint resolvers and plugins; `sharp` uses patched 7.8.6 | Mostly development; `sharp` is a production image dependency | Visitor HTML does not invoke semver range parsing |
| `zod` | 4.4.3 | high | GHSA-mrhx-c7xc-m3w5 | `eslint-plugin-react-hooks` | Development tooling | Not shipped to visitors |
| `@typescript-eslint/*` | 8.63.0 | moderate | via vulnerable `minimatch` | `eslint-config-next` | Development tooling | Not shipped to visitors |

Production exposure assessment: the two `--omit=dev` findings are denial-of-service issues in build-time packages. They are not dismissed. They are not currently reachable as visitor-facing application features. The critical `cross-spawn` finding requires local Windows process spawning with attacker-controlled command arguments and is not part of the deployed static website.

Available remediation exists for every finding, generally as a compatible patch or minor update. Compatibility impact was not accepted in this phase because the dry-run fix set was broader than a narrowly scoped security patch and included a major transitive bump. A later hardening phase should apply those updates with full regression validation.

### Applied fixes

None.

### Remaining vulnerabilities

All 15 audit findings remain unresolved.

### CSP assessment

The Content Security Policy is unchanged:

```
default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
```

`'unsafe-inline'` is present in `script-src` and `style-src`.

The production HTML requires it because:

- Next.js emits inline scripts for the Turbopack runtime and `self.__next_f` flight payload. The built homepage contained 22 inline scripts.
- The root layout emits an inline JSON-LD script.
- `next/image` emits inline `style` attributes, including `color:transparent` and `object-position`.
- Next.js documentation states that nonce-based CSP requires dynamic rendering. That would disable the current static generation and CDN-cache model.
- Experimental SRI can add integrity hashes to external files, but it does not remove the need to allow the inline scripts generated by the current static App Router output.

No narrowly scoped CSP tightening was available without either weakening another protection or changing rendering architecture. The residual XSS risk remains. The current CSP does not provide complete protection against cross-site scripting. A future security-hardening phase should revisit nonce or hash-based CSP if the owner accepts dynamic rendering or a later Next.js static-hash solution.

### Residual security risks

- CSP `'unsafe-inline'` for scripts and styles
- Unresolved npm audit findings, including critical development-tooling `cross-spawn`
- HSTS is supplied by the live Vercel host, not by the application
- Unused starter SVG files remain publicly reachable, as previously certified

## Hosting readiness

### Verified hosting configuration

Public and repository evidence:

| Item | Finding |
|---|---|
| Live host | Vercel |
| Live site | Earlier published website titled “Blue Atlantic \| Caribbean Enterprise Infrastructure” |
| Apex HTTPS | HTTP 200, Let’s Encrypt certificate for `blueatlantic.co`, valid 2026-11-19 to 2027-02-17 |
| WWW HTTPS | HTTP 307 to `https://blueatlantic.co/` |
| HTTP apex | HTTP 308 to `https://blueatlantic.co/` |
| HSTS on live host | `max-age=63072000` |
| Nameservers | `ns1.vercel-dns.com`, `ns2.vercel-dns.com` |
| Apex A records | `64.29.17.65`, `216.198.79.1` |
| Git remote | `https://github.com/triton202529/blue-atlantic-website.git` |
| GitHub default branch | `main` at `a82e59573d0d1da4426bac8b1f6acaf26b522cf6` |
| Latest GitHub Production deployment | SHA `a82e59573d0d1da4426bac8b1f6acaf26b522cf6`, 9 August 2026, success |
| Production deployment URL recorded by GitHub | `https://blue-atlantic-website-qpso1iv4g-arkim-wallaces-projects.vercel.app` |
| Observed Vercel account slug | `arkim-wallaces-projects` |
| Local `.vercel` directory | Absent |
| Vercel CLI | Logged out |
| Repository build command | `npm run build` |
| Source production URL default | `https://blueatlantic.co` |
| `.env.example` | `NEXT_PUBLIC_SITE_URL=https://blueatlantic.co` |

GitHub Preview deployments were created by `vercel[bot]` for later feature-branch SHAs on 23 December 2026. That shows the GitHub repository is connected to a Vercel project that creates preview deployments. It does not by itself prove the current dashboard production-branch setting.

The certified BA-WEB-04 and BA-WEB-04A branches are local only. They are not present on the GitHub remote.

### Unverified settings

These were not guessed. The owner should confirm them in the Vercel dashboard:

1. Project name and team or account.
2. Connected Git repository is `triton202529/blue-atlantic-website`.
3. Production branch is `main`.
4. Preview deployments are enabled for non-production branches.
5. Build command is `npm run build` or the Next.js default.
6. Install command is `npm ci` or the Vercel default.
7. Node.js version is compatible with Next.js 16.5.3 (`>=20.9.0`).
8. `NEXT_PUBLIC_SITE_URL` is `https://blueatlantic.co` in Production.
9. Domain aliases include `blueatlantic.co` and `www.blueatlantic.co`.
10. Deployment protection, if any, does not block the public production domain.
11. Instant Rollback is available to the 9 August 2026 production deployment.

### Domain configuration

The certified website can replace the existing production website through the current Vercel-hosted domain without changing DNS, provided the same Vercel project continues to serve `blueatlantic.co`. DNS changes are not required for that replacement and were not made.

Email-related DNS observed and left unchanged:

- MX: `smtp.google.com`
- DKIM: `google._domainkey.blueatlantic.co` present
- TXT: two Google site-verification records
- No SPF TXT record was observed
- No DMARC record was observed at `_dmarc.blueatlantic.co`

Missing SPF and DMARC are email-operations observations. They are outside this website closeout and must not be changed without a separate owner decision.

## Talkledger review

Unrelated uncommitted changes remain only in the original working tree.

| Item | Certified baseline | Proposed uncommitted change |
|---|---|---|
| Status | In Development | Ready for launch |
| Note | Not yet publicly launched or available for download. | Talkledger is ready for launch and is not yet available for public download. |
| Platforms grouping | In development, with Tropicash and Tropicart | New Ready for launch section; removed from In development |
| Presentation | Text wordmark; no approved logo | Icon `public/brand/ecosystem/talkledger-icon.png` |
| Affected files | none in the certified build | `lib/platforms.ts`, `app/companies/page.tsx`, `components/PlatformLogo.tsx`, `app/globals.css`, `public/brand/ecosystem/talkledger-icon.png` |

Icon provenance: the untracked PNG is 433,922 bytes, SHA-256 `550F53DD4C24452BCAF3819D6F535B5DA44FB0C2FE530954A4F9C24A1D4E38C8`, identical to `C:\Users\akimw\talkledger\assets\images\talkledger-icon.png`. It is the owner-supplied TalkLedger application icon used in the separate Android workstream. It is not part of the certified website design.

Impact: the proposed edits would change platform classification, Platforms page structure, homepage/status presentation through shared platform data, and visual identity. They would also conflict with the closeout Legal page, which states that Talkledger is in development.

The owner previously confirmed that a packaged Talkledger Android application works. Successful packaging does not establish public availability.

Recommendation:

- **In development** remains the certified and currently supportable public classification.
- **Ready for launch** may be considered only if the owner explicitly authorizes that wording and accepts that the application is still not publicly downloadable.
- **Limited release** would require a defined restricted distribution channel and owner authorization. No such public website evidence exists.
- **Publicly available** is not supported. There is no approved public download, store listing, or owner authorization for public availability.

These Talkledger changes were not staged or committed. If later approved, they must be incorporated through a separately validated change before deployment.

## SEO and production metadata

The production build uses `https://blueatlantic.co` for canonical URLs, Open Graph URLs, sitemap entries, and robots sitemap location. No localhost or development port appears in production metadata.

| Check | Result |
|---|---|
| Home title | Blue Atlantic \| A Caribbean-born Enterprise Group |
| Legal title | Legal information \| Blue Atlantic |
| Legal description | Terms of use, privacy notice, intellectual property, platform disclosures and photograph attribution for the Blue Atlantic Inc. corporate website. |
| Legal canonical | `https://blueatlantic.co/legal` |
| Sitemap includes `/legal` | Yes |
| Robots | Allow `/`; sitemap `https://blueatlantic.co/sitemap.xml` |
| Organization and WebSite JSON-LD | Present, using approved corporate information only |
| 404 | HTTP 404 and `noindex` |
| Favicon / apple icon | HTTP 200 |
| Search Console or Bing submission | Not performed |

## Performance preservation

No general performance work was reopened. Local production-mode Lighthouse results, which are not real-world production measurements:

| Route | Form factor | BA-WEB-04 | BA-WEB-04A |
|---|---|---|---|
| Home | Mobile | 97 | 99 |
| Home | Desktop | 72 | 85 |
| Legal | Desktop | 92 | 85 |

Homepage mobile performance remains in the previously recorded 97–99 range. Desktop scores moved within ordinary local variance. An earlier contended desktop run scored 69 and an earlier contended mobile run scored 59; those runs were discarded after isolated reruns. Legal desktop performance moved from 92 to 85 after the page became substantially longer. That is documented as a local observation, not a production measurement. No material design or photography regression was introduced.

## Regression evidence

| Check | Result |
|---|---|
| TypeScript `tsc --noEmit` | Passed |
| ESLint | Passed |
| Automated unit-test script | None. No tests were claimed as passed. |
| Clean production build | Passed on Next.js 16.5.3 |
| Build ID | `aPFtdM0iVbasaPDVse1VA` |
| Public routes | `/`, `/about`, `/companies`, `/technology`, `/contact`, `/legal` returned 200 |
| Unknown path | 404 |
| Internal links | Returned 200 |
| External links | Returned 200, including WhatsApp, platform sites, Commons, and Creative Commons |
| Talkledger certified presentation | In Development; text wordmark; certified note retained |
| Coming Soon on Legal page | Absent |
| Development overlay | Absent |
| Security headers | Present |
| Cookies | None set by the local production preview |
| Accessibility | Lighthouse accessibility 100 on measured routes |
| Console errors | Lighthouse `errors-in-console` passed on measured routes |
| Responsive Legal page | Desktop, tablet, and mobile layouts rendered without horizontal overflow at 390px |
| Unchanged pages | Home, Technology, Platforms, Contact, and footer remained visually consistent with the BA-WEB-04 baseline |

Evidence is stored in `docs/ba-web-04a-closeout/`.

Ports 3000 and 3100 were not listening and were not started or stopped. Port 3200 previously served the certified BA-WEB-04 preview from `C:\Users\akimw\AppData\Local\Temp\ba-04-build` and was replaced only after that identity was confirmed.

## Deployment handoff

Do not execute these steps in this phase.

1. Owner completes the authorization checklist below.
2. If Talkledger changes are approved, implement them as a separate validated change.
3. After explicit BA-WEB-05 authorization, publish the approved closeout commit. The implementation commit is `5a31d2b28c57e6a3dcf896e8a64a710ecaac102e`. The certified closeout branch is currently local only.
4. Confirm the Vercel production branch and whether a merge or push to that branch deploys automatically. Historical GitHub Production deployments occurred for `main` commits, including `a82e59573d0d1da4426bac8b1f6acaf26b522cf6`.
5. Do not change DNS for the website replacement if the current Vercel project already serves `blueatlantic.co`.
6. After publication, verify live routes, Legal page, WhatsApp and email links, canonical tags, sitemap, robots, HTTPS, and security headers.
7. Submit the sitemap for indexing only after live verification and owner authorization.

Rollback target: the current production deployment of `a82e59573d0d1da4426bac8b1f6acaf26b522cf6`, GitHub Production deployment `5815761142`, created 9 August 2026. Rollback would restore the earlier live website. Instant Rollback availability in the Vercel dashboard remains unverified.

Expected production impact: the current live website would be replaced by the approved Blue Atlantic corporate website. Email DNS would remain unchanged if no DNS edits are made.

## Final owner authorization checklist

None of these items is marked accepted.

1. Acceptance of the completed Legal page. **Pending.**
2. Confirmation of WhatsApp message delivery to `+1 (869) 767-2334`. **Pending.**
3. Decision on the proposed Talkledger status and icon. **Pending.** Recommended current public classification: In development, not publicly available.
4. Confirmation of Vercel production configuration. **Pending.**
5. Acceptance of documented residual security and performance limitations. **Pending.**
6. Explicit authorization to begin BA-WEB-05. **Pending.**

## Conditions remaining

- Owner acceptance and, where appropriate, qualified legal review of the Legal page
- Owner confirmation of WhatsApp delivery
- Owner decision on Talkledger
- Owner confirmation of Vercel project settings, production branch, environment variable, and rollback
- Acceptance of residual CSP, dependency, and local performance limitations
- Explicit authorization before any merge, push, deployment, DNS change, or indexing submission
