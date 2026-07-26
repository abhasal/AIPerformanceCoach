/**
 * Oura CORS relay — deploy free at workers.cloudflare.com (~2 minutes)
 *
 * Why: browsers block JavaScript calls to api.ouraring.com because Oura's API
 * doesn't send CORS headers. This stateless relay forwards your request to Oura
 * and adds the header. It stores nothing, logs nothing, and only talks to Oura.
 *
 * Deploy:
 *   1. Sign up free at https://dash.cloudflare.com → Workers & Pages → Create Worker
 *   2. Replace the default code with this file, click Deploy
 *   3. Copy the worker URL (e.g. https://oura-relay.yourname.workers.dev)
 *   4. In the Recover app, sync Oura — when asked, paste the worker URL
 */
export default {
  async fetch(req) {
    const cors = {
      'Access-Control-Allow-Origin': 'https://abhasal.github.io',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Max-Age': '86400'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: cors });
    const url = new URL(req.url);
    // Forward only Oura API v2 paths — nothing else can pass through this relay
    if (!url.pathname.startsWith('/v2/')) return new Response('Not found', { status: 404, headers: cors });
    const upstream = await fetch('https://api.ouraring.com' + url.pathname + url.search, {
      headers: { Authorization: req.headers.get('Authorization') || '' }
    });
    const body = await upstream.text();
    return new Response(body, {
      status: upstream.status,
      headers: { ...cors, 'Content-Type': 'application/json' }
    });
  }
};
