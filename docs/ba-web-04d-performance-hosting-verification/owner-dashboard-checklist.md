# BA-WEB-04D owner Vercel verification checklist

Vercel CLI and dashboard access were not available. These checks were not independently verified. Owner-supplied screenshots remain observations only.

Do not paste secret values into chat or reports. Confirm names only.

## Before any production deployment

| Dashboard path | Setting | Expected value | Release blocker if wrong? | Owner confirmation |
|---|---|---|---|---|
| Project `blue-atlantic-website` → Settings → Git | Connected repository | `triton202529/blue-atlantic-website` | Yes | Screenshot or written confirmation |
| Settings → Git | Production branch | `main`, unless the owner states otherwise | Yes | Screenshot or written confirmation |
| Settings → General | Framework preset | Next.js | Yes | Screenshot |
| Settings → General | Root directory | Repository root / empty | Yes | Screenshot |
| Settings → General | Build command | `next build` or `npm run build` | Yes | Screenshot |
| Settings → General | Install command | `npm ci` or project default equivalent | Yes | Screenshot |
| Settings → General | Output directory | Next.js default | Yes | Screenshot |
| Settings → General | Node.js version | Compatible with Next.js 16.5.3, expected 20.x or later as shown in the dashboard | Yes | Screenshot of the selected version |
| Settings → Environment Variables | Names only | Confirm whether `NEXT_PUBLIC_SITE_URL` exists. If set, it should be `https://blueatlantic.co`. Do not copy values. | Yes if a wrong public URL would be published | Names-only confirmation |
| Settings → Domains | Apex and `www` | `blueatlantic.co` attached; `www` redirects to apex | Yes | Screenshot |
| Settings → Deployment Protection | Production and preview protection | Production publicly reachable; previews protected if that is the owner's intent | Yes for production exposure | Screenshot |
| Settings → Analytics / Speed Insights | Analytics and Speed Insights | Disabled, matching the current legal notice | Yes if enabled without a legal update | Screenshot |
| Deployments | Current production deployment | Record the live deployment ID and commit `a82e595` before replacement | Yes, needed for rollback | Screenshot of deployment identity |

## After a hosted preview or production deployment exists

These cannot be certified from local evidence alone.

| Check | Expected result | When |
|---|---|---|
| Hosted preview URL serves the certified commit | Preview matches the accepted 04D build | After owner-authorized preview |
| Preview robots | Preview remains non-indexable | After preview exists |
| Production HTTPS | `https://blueatlantic.co` serves the new site, not “Caribbean Enterprise Infrastructure” | After authorized production deployment |
| HSTS | Present on production HTTPS responses | After production deployment |
| Security headers | CSP and companion headers match the certified application policy | After production deployment |
| Instant Rollback | Confirm the previous production deployment remains available as the rollback target | After production deployment, using the recorded prior deployment |

Hobby commercial-use eligibility remains a separate owner/provider question. It is not resolved by these technical checks.
