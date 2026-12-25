# BA-WEB-05 Production Deployment Runbook

This runbook prepares a controlled production deployment of the Blue Atlantic Inc. corporate website. It does not authorize deployment. BA-WEB-05 must not start until the owner explicitly accepts the BA-WEB-04C outcome and grants production deployment authorization.

Do not execute this runbook during BA-WEB-04C.

## 1. Final owner acceptance

Confirm written owner acceptance of:

- The BA-WEB-04C classification and remaining limitations.
- Talkledger Ready for Launch presentation.
- Preserved Legal wording and last-updated date, or a separately authorized date change.
- Residual CSP `'unsafe-inline'` limitations.
- Desktop laboratory performance below the 90+ target, if the owner chooses to proceed without further performance work.
- The remaining moderate development-tooling `minimatch` findings, unless a major transitive upgrade is separately authorized.
- Explicit production deployment authorization.

WhatsApp functionality is already owner-verified. Do not send test messages unless the owner separately chooses to do so.

## 2. Certified commit identification

Identify the final BA-WEB-04C commit on `ba-web-04c-final-launch-readiness`.

Confirm that the implementation commit is an ancestor of the final certification commit, and that `427484e522eb43386f15babb1604e036a1b35b04` remains an ancestor of both.

Record:

- Final certification commit SHA.
- Isolated or production build ID after the authorized deployment build.
- Owner-review preview used for final acceptance.

## 3. Clean working-tree verification

In the deployment worktree:

```
git status --short --branch
git rev-parse HEAD
```

The working tree must be clean. Do not reset, stash, overwrite or modify the unrelated Talkledger working-tree changes in `C:\Users\akimw\blueatlantic`.

## 4. Git ancestry verification

```
git merge-base --is-ancestor 427484e522eb43386f15babb1604e036a1b35b04 HEAD
git log --oneline --decorate -12
```

Confirm the deployment candidate contains the certified BA-WEB-04B and BA-WEB-04C commits.

## 5. Controlled integration into the approved production branch

The publicly observed GitHub default branch is `main`. Confirm with the owner that `main` remains the intended production branch before any merge.

Only after explicit authorization:

1. Push the certified branch if the owner has authorized a remote update.
2. Open or update the approved integration path into the production branch.
3. Merge only the certified commit set.
4. Do not include unrelated original-repository working-tree changes.

This runbook does not itself authorize a push or merge.

## 6. Vercel production deployment

Before any production deployment, the owner must verify the currently unverified Vercel settings:

- Correct Vercel account or team.
- Correct project connected to `triton202529/blue-atlantic-website`.
- Production branch, expected to be confirmed as `main` unless the owner states otherwise.
- Framework preset: Next.js.
- Root directory: repository root, unless the dashboard shows otherwise.
- Build command: `npm run build` or the project’s confirmed equivalent.
- Install command: `npm ci` or the project’s confirmed equivalent.
- Output: Next.js default.
- Node.js runtime compatible with Next.js 16.5.3.
- Environment variables, especially `NEXT_PUBLIC_SITE_URL=https://blueatlantic.co` if used. Do not copy secret values into reports.
- Analytics and Speed Insights disabled unless the owner separately authorizes tracking and a legal-notice update.
- Deployment protection appropriate for production and previews.

After those checks and explicit authorization, deploy the certified production commit through the verified Vercel project. Prefer the project’s existing Git integration so the production deployment corresponds to the approved branch commit.

Do not deploy from an uncertified local dirty tree.

## 7. Domain and HTTPS verification

Intended corporate domain: `blueatlantic.co`.

Public evidence currently shows:

- Apex HTTPS returns 200.
- `www` HTTPS redirects to the apex.
- HTTP redirects to HTTPS.
- The live certificate and host are Vercel.

After the authorized deployment, verify:

1. `https://blueatlantic.co` serves the certified corporate website, not the earlier “Caribbean Enterprise Infrastructure” site.
2. `https://www.blueatlantic.co` reaches the intended canonical host.
3. HTTP requests redirect to HTTPS.
4. The certificate covers the intended hostnames.
5. HSTS is present on the production HTTPS responses.

## 8. DNS and corporate email preservation

Do not change DNS unless the owner separately authorizes a specific record change.

Preserve at minimum:

- Nameservers currently observed as `ns1.vercel-dns.com` and `ns2.vercel-dns.com`, unless the owner directs otherwise.
- Apex and `www` records required for the verified Vercel domain configuration.
- MX `smtp.google.com`.
- DKIM `google._domainkey.blueatlantic.co`.
- Existing Google site-verification TXT records.
- SPF and DMARC if they exist at deployment time. None were observed during BA-WEB-04C.

Do not replace website A records in a way that removes mail routing. After any authorized domain change, re-check MX, DKIM and mailbox delivery with the owner.

## 9. Production smoke testing

After deployment, verify:

- `/`, `/about`, `/companies`, `/technology`, `/contact`, `/legal`
- `/robots.txt` and `/sitemap.xml`
- Unknown route returns 404
- Homepage slogan “Your future looks bright with Blue Atlantic.”
- Talkledger Ready for Launch showcase, Key Features heading and availability notice
- Platform classifications
- TRITON disclosures
- No Talkledger download links
- No unexpected visual regression against the accepted 04C preview

## 10. Security header verification

On production HTTPS responses, verify:

- Content-Security-Policy, including `frame-src 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and `frame-ancestors 'none'`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy`
- `Strict-Transport-Security`

Record residual `'unsafe-inline'` CSP exceptions. Do not declare the site fully hardened.

## 11. Metadata and canonical verification

Confirm production HTML uses `https://blueatlantic.co` canonical and Open Graph URLs, with no localhost values. Confirm titles, descriptions, favicon, robots and sitemap. Confirm preview deployments remain non-indexable if preview hosting is used.

Do not submit the website for indexing during smoke testing.

## 12. Production performance verification

Repeat Lighthouse or an equivalent production measurement after deployment if the owner requests it. Treat those results as production-host measurements, still distinct from field Core Web Vitals unless real-user data is later collected. Do not enable analytics merely to obtain performance data.

## 13. Contact channel verification

Verify without sending messages unless the owner chooses to:

- `mailto:contact@blueatlantic.co`
- WhatsApp display `+1 (869) 767-2334`
- WhatsApp destination `https://wa.me/18697672334` with the approved prefilled message
- Inquiry links and subjects

## 14. Rollback procedure

Use only rollback methods confirmed in the verified Vercel project.

Preferred order, once dashboard access is available:

1. If Vercel Instant Rollback is available, restore the previously published production deployment.
2. Otherwise redeploy the last known-good production commit from the verified project history.
3. If the production branch was updated, revert or reset only with explicit owner authorization and without rewriting unrelated work.

The currently live site is the earlier published website. Record its production deployment identifier before replacing it, so rollback has a known target.

DNS rollback is a separate owner-authorized action and must preserve email records.

## 15. Search indexing authorization

Search indexing remains unauthorized until the owner separately approves it after a successful production smoke test.

Until that authorization:

- Do not submit sitemaps to Google Search Console or other indexing services.
- Do not request indexing.
- Keep preview deployments non-indexable.

If the owner later authorizes indexing, confirm the production robots and canonical host first, then submit only the approved production sitemap.

## Stop condition

If any required verification fails, stop and report. Do not continue to domain cutover, indexing or public announcement.
