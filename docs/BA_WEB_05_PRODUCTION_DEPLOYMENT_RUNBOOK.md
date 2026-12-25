# BA-WEB-05 Production Deployment Runbook

This runbook prepares a controlled production deployment of the Blue Atlantic Inc. corporate website. It does not authorize deployment. BA-WEB-05 must not start until the owner explicitly accepts the BA-WEB-04D outcome and grants production deployment authorization.

Do not execute this runbook during BA-WEB-04D.

The owner has decided to retain Vercel for now, on the existing Hobby account. No paid upgrade, hosting migration, DNS change or additional operating expense is authorized by this runbook.

## 1. Final owner acceptance

Confirm written owner acceptance of:

- The BA-WEB-04D classification and remaining limitations.
- Talkledger Ready for Launch presentation.
- Preserved Legal wording and last-updated date 25 December 2026, or a separately authorized date change.
- Residual CSP `'unsafe-inline'` limitations.
- The remaining moderate development-tooling `minimatch` findings, unless a major transitive upgrade is separately authorized.
- Laboratory performance results as laboratory results only, not real-world Core Web Vitals.
- The decision to retain Vercel Hobby, while keeping commercial-use eligibility as a separate unresolved provider risk.
- Explicit production deployment authorization.

WhatsApp functionality is already owner-verified. Do not send test messages unless the owner separately chooses to do so.

Legal acceptance remains an explicit owner decision.

## 2. Certified commit identification

Identify the final BA-WEB-04D commit on `ba-web-04d-final-performance-hosting-verification`.

Confirm that implementation commit `f7f9df8d8ff41cddcfa0dc5f6d528fd78df7ca74` is an ancestor of the final certification commit, and that `78de3d65076afc6e3ae934b796283421c24d7dd7` remains an ancestor of both.

Record:

- Final certification commit SHA.
- Isolated or production build ID after the authorized deployment build.
- Owner-review preview used for final acceptance.

The BA-WEB-04D isolated production build ID was `0w0ukeRaOVwBwVnD0mFRB`. A later authorized deployment build may produce a different ID.

## 3. Clean working-tree verification

In the deployment worktree:

```
git status --short --branch
git rev-parse HEAD
```

The working tree must be clean. Do not reset, stash, overwrite or modify the unrelated Talkledger working-tree changes in `C:\Users\akimw\blueatlantic`.

## 4. Git ancestry verification

```
git merge-base --is-ancestor 78de3d65076afc6e3ae934b796283421c24d7dd7 HEAD
git merge-base --is-ancestor f7f9df8d8ff41cddcfa0dc5f6d528fd78df7ca74 HEAD
git log --oneline --decorate -12
```

Confirm the deployment candidate contains the certified BA-WEB-04C and BA-WEB-04D commits.

## 5. Required hosting verification

Before any production deployment, the owner must complete `docs/ba-web-04d-performance-hosting-verification/owner-dashboard-checklist.md`.

Required pre-deployment confirmations:

- Correct Vercel account or team.
- Project `blue-atlantic-website` connected to `triton202529/blue-atlantic-website`.
- Production branch, expected to be `main` unless the owner states otherwise.
- Framework preset Next.js.
- Root directory at the repository root, unless the dashboard shows otherwise.
- Build command `npm run build` or the confirmed equivalent.
- Install command `npm ci` or the confirmed equivalent.
- Output: Next.js default.
- Node.js runtime compatible with Next.js 16.5.3.
- Environment-variable names only. If `NEXT_PUBLIC_SITE_URL` is set, it should be `https://blueatlantic.co`. Do not copy secret values into reports.
- Analytics and Speed Insights disabled unless the owner separately authorizes tracking and a legal-notice update.
- Deployment protection appropriate for production and previews.

Owner-supplied screenshots previously indicated Hobby, production branch `main`, domain `blueatlantic.co`, and production commit `a82e595`. Those observations are not a substitute for current dashboard confirmation.

Hobby commercial-use eligibility remains unresolved. Retaining Hobby does not establish that commercial hosting is permitted.

## 6. Existing production deployment identification

The currently live site is the earlier published website titled “Blue Atlantic | Caribbean Enterprise Infrastructure”.

Owner-supplied evidence identified the existing production commit as `a82e595` with description `BA-W-011G: remove secondary public contact email`.

Before replacement, record the current production deployment ID from the verified Vercel project. The visible Instant Rollback control does not by itself prove that a future deployment can be rolled back.

## 7. Protected repository and worktree requirements

- Perform certification and deployment preparation from `C:\Users\akimw\blueatlantic-04a` or another clean worktree of the certified commit.
- Do not deploy from the dirty original repository at `C:\Users\akimw\blueatlantic`.
- Do not include unrelated Talkledger working-tree changes.
- Do not merge, push or deploy without separate authorization.

## 8. Hosted preview procedure

Only after explicit owner authorization:

1. Create a hosted preview from the certified commit through the verified Vercel Git integration.
2. Do not enable analytics or Speed Insights for the preview.
3. Confirm preview indexing protection.
4. Validate the preview with the checklist below.
5. Do not treat a local `localhost` preview as hosted verification.

## 9. Preview validation checklist

On the hosted preview, verify:

- `/`, `/about`, `/companies`, `/technology`, `/contact`, `/legal`
- Unknown route returns 404
- Homepage slogan “Your future looks bright with Blue Atlantic.”
- Talkledger Ready for Launch showcase, Key Features heading and availability notice
- Platform classifications
- No Talkledger download links
- Email and WhatsApp destinations
- No unexpected visual regression against the accepted 04D preview
- Preview remains non-indexable
- No analytics, tracking pixels or unexpected third-party requests

## 10. Controlled integration into the approved production branch

The publicly observed GitHub default branch is `main`. Confirm with the owner that `main` remains the intended production branch before any merge.

Only after explicit authorization:

1. Push the certified branch if the owner has authorized a remote update.
2. Open or update the approved integration path into the production branch.
3. Merge only the certified commit set.
4. Do not include unrelated original-repository working-tree changes.

This runbook does not itself authorize a push or merge.

## 11. Production integration and deployment

After owner acceptance, hosting verification and explicit deployment authorization, deploy the certified production commit through the verified Vercel project. Prefer the project’s existing Git integration so the production deployment corresponds to the approved branch commit.

Do not deploy from an uncertified local dirty tree.
Do not upgrade the Hobby plan as part of this runbook.
Do not migrate hosting providers.

## 12. Production deployment verification

After deployment, verify:

1. `https://blueatlantic.co` serves the certified corporate website, not the earlier “Caribbean Enterprise Infrastructure” site.
2. `https://www.blueatlantic.co` reaches the intended canonical host.
3. HTTP requests redirect to HTTPS.
4. The certificate covers the intended hostnames.
5. The six public routes, robots and sitemap.
6. Canonical and Open Graph URLs use `https://blueatlantic.co`.

## 13. HTTPS and security header verification

On production HTTPS responses, verify:

- Content-Security-Policy, including `frame-src 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and `frame-ancestors 'none'`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy`
- `Strict-Transport-Security`

Record residual `'unsafe-inline'` CSP exceptions. Do not declare the site fully hardened.

Local HTTP previews do not emit HSTS. Production HSTS for this release can be confirmed only after a hosted HTTPS deployment exists. The currently live earlier site already returns `Strict-Transport-Security: max-age=63072000`.

## 14. Domain and email preservation

Do not change DNS unless the owner separately authorizes a specific record change.

Preserve:

- Corporate domain `blueatlantic.co`
- Nameservers currently observed as `ns1.vercel-dns.com` and `ns2.vercel-dns.com`, unless the owner directs otherwise
- Apex and `www` records required for the verified Vercel domain configuration
- MX `smtp.google.com`
- DKIM `google._domainkey.blueatlantic.co`
- Existing Google site-verification TXT records
- SPF and DMARC if they exist at deployment time

SPF and DMARC were not observed in BA-WEB-04C or BA-WEB-04D lookups. That is not proof that the records do not exist. Corporate email authentication remains a separate future verification task.

Contact destinations to preserve:

- `contact@blueatlantic.co`
- `+1 (869) 767-2334`
- `https://wa.me/18697672334`

## 15. Rollback procedure and prerequisites

Prerequisites:

- Current production deployment ID recorded before replacement
- Confirmed access to the verified Vercel project
- Confirmation that the previous production deployment remains available

Preferred order, once dashboard access is available:

1. If Vercel Instant Rollback is available for the new deployment, restore the previously published production deployment.
2. Otherwise redeploy the last known-good production commit from the verified project history.
3. If the production branch was updated, revert or reset only with explicit owner authorization and without rewriting unrelated work.

DNS rollback is a separate owner-authorized action and must preserve email records.

## 16. Post-deployment monitoring

After an authorized deployment:

- Confirm the public pages remain reachable.
- Confirm contact destinations.
- Confirm no analytics or Speed Insights were enabled.
- Repeat Lighthouse only if the owner requests it. Treat those results as hosted laboratory measurements, not field Core Web Vitals.
- Do not enable analytics merely to obtain performance data.

## 17. Separate indexing authorization

Search indexing remains unauthorized until the owner separately approves it after a successful production smoke test.

Until that authorization:

- Do not submit sitemaps to Google Search Console or other indexing services.
- Do not request indexing.
- Keep preview deployments non-indexable.

If the owner later authorizes indexing, confirm the production robots and canonical host first, then submit only the approved production sitemap.

## Stop condition

If any required verification fails, stop and report. Do not continue to domain cutover, indexing or public announcement.
