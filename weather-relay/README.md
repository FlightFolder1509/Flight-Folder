# Weather relay

Browsers may not read aviationweather.gov directly (no CORS header). This tiny Cloudflare Worker relays
only the METAR and TAF endpoints and adds that header. Free plan is enough.

1. Sign in at dash.cloudflare.com (free account).
2. Workers & Pages → Create → Create Worker → name it, e.g. `wx-relay` → Deploy.
3. Edit code → replace everything with `worker.js` from this folder → Deploy.
4. Copy the address, e.g. `https://wx-relay.<your-subdomain>.workers.dev`.
5. In Flight Folder: Briefing → Weather and NOTAMs → Live weather source → paste → Save and test.
