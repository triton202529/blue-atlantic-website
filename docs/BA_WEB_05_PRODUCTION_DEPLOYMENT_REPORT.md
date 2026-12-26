# BA-WEB-05 Production Deployment and Release Certification

**Classification: `BA_WEB_05_PREVIEW_DEPLOYED_AWAITING_REQUIRED_VERIFICATION`**

The certified release branch was pushed and a hosted Vercel preview build completed successfully. Hosted preview certification could not be completed because Standard Protection requires Vercel Authentication. Production `main` was not modified. The public website was not replaced.

BA-WEB-05A resumed from the existing preview. Access was retried and remained blocked by Vercel Authentication. No owner-authenticated preview review results were available. Production integration was not started.

A later resume received owner-supplied dashboard evidence that the existing preview is Ready for the certified commit, with Web Analytics and Speed Insights not enabled. Cursor’s browser session remained separate and unauthenticated. Dashboard access was not treated as completed website verification. The three reported build warnings and two deployment recommendations were not inspectable in this session. Production integration was not started.

## 1. Final classification

`BA_WEB_05_PREVIEW_DEPLOYED_AWAITING_REQUIRED_VERIFICATION`

## 2. Certified release commit

`b78641d2ddb5a412e80dbf6e0e4086dbe41e8140`

## 3. Previous production commit

`a82e59573d0d1da4426bac8b1f6acaf26b522cf6`

Message: `BA-W-011G: remove secondary public contact email`

## 4. Final production commit

Unchanged: `a82e59573d0d1da4426bac8b1f6acaf26b522cf6`

## 5. Git integration result

The certified branch `ba-web-04d-final-performance-hosting-verification` was pushed to GitHub at the certified SHA. Remote `main` was not updated. Fast-forward integration remains available because `origin/main` is an ancestor of the certified commit and the certified branch is 35 commits ahead and 0 behind.

## 6. Hosted preview URL and status

- Preview URL: `https://blue-atlantic-website-g88kvs3ko-arkim-wallaces-projects.vercel.app`
- GitHub preview deployment ID: `8853455118`
- Vercel deployment identifier from commit status: `9pjzQCYxnXrqWVhX9rqpiMPLjnfQ`
- Build status: success, completed 2026-12-26T01:04:23Z
- Access: protected by Vercel Authentication
- Hosted preview certification: not completed

## 7. Production deployment ID and status

No new production deployment was created.

Existing GitHub production deployment:

- ID: `5815761142`
- SHA: `a82e59573d0d1da4426bac8b1f6acaf26b522cf6`
- Status: success
- Created: 2026-08-09T05:19:50Z
- Deployment URL: `https://blue-atlantic-website-qpso1iv4g-arkim-wallaces-projects.vercel.app`

## 8. Public corporate website URL

`https://blueatlantic.co`

The live site still serves the earlier website titled `Blue Atlantic | Caribbean Enterprise Infrastructure`.

## 9. Deployment timestamps

| Event | Time |
|---|---|
| Current production deployment created | 2026-08-09T05:19:50Z |
| Certified release branch pushed | 2026-12-26T01:03:52Z |
| Hosted preview deployment completed | 2026-12-26T01:04:23Z |
| Production replacement | Not performed |

## 10. Public route verification

Public production routes were not re-certified as the new release because production was not replaced.

Local isolated production validation on the certified source returned 200 for `/`, `/about`, `/companies`, `/technology`, `/contact`, `/legal`, `/robots.txt`, and `/sitemap.xml`, and 404 for an unknown route.

Hosted preview routes could not be validated without authenticated access.

## 11. Desktop and mobile verification

Hosted preview desktop and mobile layouts were not verified because the preview required Vercel login. Local BA-WEB-04D owner-review preview on port 3200 remained available and continued to serve build `0w0ukeRaOVwBwVnD0mFRB`.

## 12. Security header results

Unauthenticated preview responses included Vercel protection headers, including HSTS, `X-Frame-Options: DENY`, and `X-Robots-Tag: noindex`. Those protection-layer headers are not a substitute for verifying the certified application CSP on the hosted preview.

The currently live production apex response included `Strict-Transport-Security: max-age=63072000`. Production HTTPS headers for the certified release were not verified because the certified release is not live.

## 13. Performance observations

No hosted Lighthouse run was performed against the protected preview or a new production deployment. BA-WEB-04D laboratory results remain the latest performance evidence. Those results are not field Core Web Vitals.

## 14. SEO readiness

Local certified build metadata, canonical host `https://blueatlantic.co`, robots, and sitemap were reconfirmed. Hosted preview indexing protection from the application itself was not verified. The protection layer returned `X-Robots-Tag: noindex`. No indexing submission was made.

## 15. Domain preservation

Read-only checks showed:

- Apex `https://blueatlantic.co` 200
- `www` 307 to apex
- HTTP 308 to HTTPS
- Nameservers `ns1.vercel-dns.com` and `ns2.vercel-dns.com`

No domain, DNS, or nameserver change was made.

## 16. Corporate email DNS preservation

MX `smtp.google.com` and Google DKIM remained present. Two Google site-verification TXT records remained present. SPF and DMARC were not observed. This is not email-delivery certification.

Contact destinations to preserve remain `contact@blueatlantic.co`, `+1 (869) 767-2334`, and `https://wa.me/18697672334`.

## 17. Rollback availability

Rollback was not required and was not executed. The previous production source remains available at `a82e59573d0d1da4426bac8b1f6acaf26b522cf6`. Dashboard Instant Rollback eligibility after a future replacement was not independently verified.

## 18. Remaining technical limitations

Carried forward from BA-WEB-04D:

- CSP includes `'unsafe-inline'` in `script-src` and `style-src`
- Seven moderate development-tooling minimatch audit findings remain
- Approximately 30 KiB of potentially unused shared JavaScript remains
- Laboratory performance does not establish real-world Core Web Vitals
- Production HTTPS headers for the certified release remain unverified
- Corporate email SPF and DMARC verification remains a separate task
- No automated unit-test script exists

Additional BA-WEB-05 limitations:

- Hosted preview content could not be certified without Vercel Authentication
- Vercel environment-variable inventory, complete production domain assignments, and Speed Insights status were not independently established
- Hosted Node.js version was not independently read from build logs
- BA-WEB-05A retried preview access and still could not complete authenticated hosted preview verification
- Owner-supplied dashboard evidence confirms preview Ready, Analytics not enabled, and Speed Insights not enabled; those dashboard observations were not independently re-opened here
- Three hosted build warnings and two deployment recommendations remain uninspected because their texts were not available in this session

## 19. Hosting eligibility risk

The owner retained Vercel Hobby. Hobby commercial-use eligibility remains an unresolved provider risk. Owner acceptance does not establish provider permission. The preview deployment completed without a provider rejection or plan-change demand.

## 20. Protected worktree status

- Certified worktree: `C:\Users\akimw\blueatlantic-04a` on the certified branch at `b78641d2ddb5a412e80dbf6e0e4086dbe41e8140`
- BA-WEB-05 documentation was added locally and left uncommitted so it would not alter the certified release source or trigger another deployment
- Original repository `C:\Users\akimw\blueatlantic` retained its unrelated Talkledger working-tree changes

## 21. Evidence locations

- `docs/BA_WEB_05_PRODUCTION_DEPLOYMENT_REPORT.md`
- `docs/ba-web-05-production-deployment/repository-preflight.md`
- `docs/ba-web-05-production-deployment/local-validation.md`
- `docs/ba-web-05-production-deployment/production-identity-and-rollback.md`
- `docs/ba-web-05-production-deployment/hosted-preview.md`
- `docs/ba-web-05-production-deployment/dns-baseline.md`
- `docs/ba-web-05-production-deployment/release-gate.md`
- `docs/ba-web-05-production-deployment/ba-web-05a-resume.md`
- `docs/ba-web-05-production-deployment/hosted-preview-resume-after-dashboard.md`

## 22. Recommended next action

Cursor’s browser is a separate session from the owner’s authenticated Vercel dashboard. Production integration remains blocked until one of the following occurs, without disabling Standard Protection:

1. The owner completes interactive Vercel authentication in the Cursor browser so the hosted preview can be verified here.
2. The owner explicitly confirms a hosted preview website review of the six public routes and remaining hosted checks.

The owner should also provide the text of the three build warnings and two deployment recommendations.

Preview URL:

`https://blue-atlantic-website-g88kvs3ko-arkim-wallaces-projects.vercel.app`

Do not send passwords, cookies, or tokens in chat.

## Explicit answers

- Is the redesigned Blue Atlantic website publicly live? No.
- Does the public website serve the certified BA-WEB-04D release? No.
- Was the production deployment successful? Production deployment was not started.
- Are all public pages functioning? The earlier public website remains reachable. The certified pages were verified locally and were not verified on the protected hosted preview.
- Were any hosting settings changed? No.
- Were any additional expenses incurred? None were initiated or observed.
- Were DNS or email records changed? No.
- Is rollback available? Not applicable to a production replacement. The previous production source remains available.
- Are there any outstanding material production defects? No new production release was activated. The blocking issue is incomplete hosted preview verification.
- Is BA-WEB-06 ready to begin? No.

## Owner-supplied dashboard verification

The owner-supplied Vercel observations were used as release-preparation evidence. They were not independently re-verified through the Vercel dashboard or CLI.

## Environment preflight

The certified application does not require secret credentials to build. `NEXT_PUBLIC_SITE_URL` is optional and defaults to `https://blueatlantic.co`. Preview deployments set robots to disallow indexing when `VERCEL_ENV` is `preview`. Existing Vercel environment-variable values were not independently inventoried. Analytics and Speed Insights were not enabled.

## Release scope

No website redesign, content change, analytics activation, Talkledger publication, or BA-WEB-06 work was performed.
