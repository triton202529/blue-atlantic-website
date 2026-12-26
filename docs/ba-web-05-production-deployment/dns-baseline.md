# BA-WEB-05 DNS baseline

Read-only lookups were performed before any production integration. No DNS, nameserver, or email-provider setting was changed.

| Record | Observed value |
|---|---|
| NS | `ns1.vercel-dns.com`, `ns2.vercel-dns.com` |
| Apex A | `64.29.17.65`, `64.29.17.1` |
| `www` A | `216.198.79.65`, `64.29.17.1` |
| MX | `smtp.google.com`, preference 1 |
| DKIM | Present at `google._domainkey.blueatlantic.co` |
| Apex TXT | Two Google site-verification records present |
| SPF | Not observed in the TXT lookup |
| DMARC | Not observed at `_dmarc.blueatlantic.co` |

Absence of observed SPF or DMARC records is not proof that those records do not exist. This DNS inspection is not end-to-end email-delivery certification.

Google site-verification values and DKIM key material are omitted from this record.
