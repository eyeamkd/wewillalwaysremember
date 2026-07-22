/**
 * Anonymous submission endpoint for wewillalwaysremember.in.
 *
 * Receives a JSON POST from the site's contribute form and creates a public
 * GitHub issue on the record's repository. No submitter identity is required
 * or stored; the issue is created by the record's own bot token.
 *
 * Also serves /count — the site-wide visitor counter (GET reads, POST
 * increments). Only a bare number is stored; no visitor data of any kind.
 */

import { DurableObject } from 'cloudflare:workers';

const REPO = 'eyeamkd/wewillalwaysremember';
const ALLOWED_ORIGINS = [
  'https://wewillalwaysremember.in',
  'https://www.wewillalwaysremember.in',
  'http://localhost:4321', // astro dev
];

// Hard caps so the endpoint can't be used to dump junk into issues.
const MAX_TITLE = 140;
const MAX_FIELD = 4000;
const MAX_BODY_TOTAL = 12000;

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
  });
}

const clip = (s, n) => String(s ?? '').trim().slice(0, n);

/**
 * Single Durable Object holding the site-wide visitor count. A DO serializes
 * its requests, so concurrent visits can't lose increments the way a KV
 * read-modify-write would.
 */
export class VisitCounter extends DurableObject {
  async increment() {
    const count = ((await this.ctx.storage.get('count')) || 0) + 1;
    await this.ctx.storage.put('count', count);
    return count;
  }

  async current() {
    return (await this.ctx.storage.get('count')) || 0;
  }
}

async function handleCount(request, env, origin) {
  const stub = env.COUNTER.getByName('site');
  if (request.method === 'POST') {
    return json({ ok: true, count: await stub.increment() }, 200, origin);
  }
  if (request.method === 'GET') {
    return json({ ok: true, count: await stub.current() }, 200, origin);
  }
  return json({ ok: false, error: 'GET or POST only' }, 405, origin);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (new URL(request.url).pathname === '/count') {
      return handleCount(request, env, origin);
    }
    if (request.method !== 'POST') {
      return json({ ok: false, error: 'POST only' }, 405, origin);
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ ok: false, error: 'Invalid JSON' }, 400, origin);
    }

    // Honeypot: real users never fill this hidden field. Pretend success to bots.
    if (data.website) {
      return json({ ok: true, url: null }, 200, origin);
    }

    const kind = data.kind === 'correction' ? 'correction' : 'entry-suggestion';
    const title = clip(data.title, MAX_TITLE);
    const when = clip(data.when, 200);
    const government = clip(data.government, 200);
    const details = clip(data.details, MAX_FIELD);
    const sources = clip(data.sources, MAX_FIELD);
    const credit = clip(data.credit, 120);

    if (!title) return json({ ok: false, error: 'A one-line summary is required.' }, 422, origin);
    if (!sources || !/https?:\/\/\S{4,}/.test(sources)) {
      return json(
        { ok: false, error: 'At least one source link (http…) is required — the record cannot accept unsourced submissions.' },
        422,
        origin
      );
    }

    const lines = [
      `> Submitted anonymously via the [contribute form](https://wewillalwaysremember.in/contribute). Sources must be verified by a maintainer before any entry is drafted.`,
      '',
      kind === 'correction' ? '### Entry / what is wrong' : '### What happened',
      details || '_(not provided)_',
      '',
      '### When',
      when || '_(not provided)_',
      '',
      '### Government in power',
      government || '_(not provided)_',
      '',
      '### Sources',
      sources,
    ];
    if (credit) lines.push('', '### Credit requested', credit);
    const body = lines.join('\n').slice(0, MAX_BODY_TOTAL);

    const prefix = kind === 'correction' ? '[Correction]' : '[Entry]';
    const res = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${(env.GITHUB_TOKEN || '').trim()}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'wwar-submit-worker',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: JSON.stringify({
        title: `${prefix} ${title}`,
        body,
        labels: [kind, 'via-form'],
      }),
    });

    if (!res.ok) {
      console.log('GitHub API error', res.status, (await res.text()).slice(0, 500));
      return json({ ok: false, error: 'Could not record the submission. Please try again later.' }, 502, origin);
    }
    const issue = await res.json();
    return json({ ok: true, url: issue.html_url }, 200, origin);
  },
};
