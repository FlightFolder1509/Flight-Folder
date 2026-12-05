// Flight Folder weather relay (Cloudflare Worker).
// Passes METAR/TAF requests through to aviationweather.gov (NOAA) and adds the CORS header
// browsers need. Only /api/data/metar and /api/data/taf are allowed; nothing is stored.
const ALLOWED = ['/api/data/metar', '/api/data/taf'];
export default {
  async fetch(request) {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(request.url);
    if (request.method !== 'GET' || !ALLOWED.includes(url.pathname)) return new Response('Not found', { status: 404, headers: cors });
    const upstream = await fetch('https://aviationweather.gov' + url.pathname + url.search, { headers: { 'User-Agent': 'FlightFolder-weather-relay/1.0' } });
    return new Response(upstream.body, { status: upstream.status, headers: { ...cors, 'Content-Type': upstream.headers.get('Content-Type') || 'application/json', 'Cache-Control': 'public, max-age=120' } });
  }
};
