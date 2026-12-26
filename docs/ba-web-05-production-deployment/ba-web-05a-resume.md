# BA-WEB-05A resume evidence

Date of checks: 26 December 2026 UTC.

## Authorization

The owner instructed continuation of BA-WEB-05. Production deployment authorization remains conditional on successful hosted preview verification. No individual hosted preview test results were supplied.

## Reconfirmed baseline

| Item | Observed value |
|---|---|
| Certified worktree HEAD | `b78641d2ddb5a412e80dbf6e0e4086dbe41e8140` |
| Certified branch | `ba-web-04d-final-performance-hosting-verification` |
| Remote certified branch | `b78641d2ddb5a412e80dbf6e0e4086dbe41e8140` |
| Remote `main` | `a82e59573d0d1da4426bac8b1f6acaf26b522cf6` |
| Fast-forward | Available. 35 ahead, 0 behind |
| GitHub repository | `triton202529/blue-atlantic-website` |
| Local uncommitted BA-WEB-05 docs | Preserved |
| Original Talkledger working tree | Preserved |
| Talkledger icon SHA-256 | `550F53DD4C24452BCAF3819D6F535B5DA44FB0C2FE530954A4F9C24A1D4E38C8` |
| Local Node.js | v24.14.0 |

## Hosted preview access retry

Existing preview deployment remained:

- URL: `https://blue-atlantic-website-g88kvs3ko-arkim-wallaces-projects.vercel.app`
- GitHub deployment ID: `8853455118`
- Vercel deployment ID: `9pjzQCYxnXrqWVhX9rqpiMPLjnfQ`
- Status: success

Unauthenticated request again returned HTTP 302 to Vercel SSO with `X-Robots-Tag: noindex`.

The Cursor browser session was not authenticated to Vercel and reached the Vercel login page. No Vercel CLI, GitHub CLI, or Vercel MCP session was available.

No owner-authenticated preview review was completed. Hosted preview checks were not marked as passed.

## Public website and protection

- `https://blueatlantic.co` remained 200 and continued to serve `Blue Atlantic | Caribbean Enterprise Infrastructure`
- `www` remained 307 to apex
- HTTP remained 308 to HTTPS
- Public alias `https://blue-atlantic-website.vercel.app` continued to serve the earlier site
- Live earlier-site HTML did not contain Vercel Analytics, Speed Insights, or Google Analytics markers
- Deployment protection was not changed

## Remaining unverified dashboard items

The following still could not be independently established without authenticated Vercel access:

- Environment-variable names
- Complete production domain assignment list beyond the publicly observed hosts
- Speed Insights dashboard status
- Hosted Node.js version from build logs
- Instant Rollback eligibility

These remain configuration-verification gaps. They are distinct from the blocking hosted-preview content verification requirement.

## Gate decision

Production integration into `main` was not performed.
