// VC portfolio seed parsing for reverse ATS scans.

export const SLUG_RE = /^[A-Za-z0-9._-]+$/;

function slugify(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function validUrl(value) {
  try {
    const url = new URL(String(value ?? '').trim());
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href.replace(/\/$/, '') : '';
  } catch {
    return '';
  }
}

function htmlAttr(attrs, name) {
  const re = new RegExp(`${name}\\s*=\\s*["']([^"']+)["']`, 'i');
  return attrs.match(re)?.[1] ?? '';
}

function decodeHtml(value) {
  return String(value ?? '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function dedupe(entries) {
  const seen = new Set();
  const out = [];
  for (const entry of entries) {
    const key = entry.slug || slugify(entry.name);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(entry);
  }
  return out;
}

export function parseYCPayload(payload) {
  const companies = Array.isArray(payload?.companies)
    ? payload.companies
    : Array.isArray(payload)
      ? payload
      : [];
  const entries = [];
  for (const company of companies) {
    const name = String(company?.name ?? '').trim();
    const slug = String(company?.slug ?? slugify(name)).trim().toLowerCase();
    if (!name || !SLUG_RE.test(slug)) continue;
    entries.push({
      name,
      slug,
      url: validUrl(company?.website ?? company?.url),
      source: 'yc',
      batch: company?.batch ? String(company.batch) : undefined,
      ats: company?.ats,
      ats_id: company?.ats_id,
    });
  }
  return dedupe(entries);
}

export function parseA16zPayload(html) {
  const entries = [];
  const anchorRe = /<a\b([^>]*)>/gi;
  for (const match of String(html ?? '').matchAll(anchorRe)) {
    const attrs = match[1] ?? '';
    const name = decodeHtml(htmlAttr(attrs, 'data-company-name')).trim();
    if (!name) continue;
    const dataUrl = decodeHtml(htmlAttr(attrs, 'data-company-url')).trim();
    const href = decodeHtml(htmlAttr(attrs, 'href')).trim();
    const url = validUrl(dataUrl || href);
    const slug = slugify(name);
    if (!slug || !SLUG_RE.test(slug)) continue;
    entries.push({ name, slug, url, source: 'a16z' });
  }
  return dedupe(entries);
}

export function parseSeedEntries(payload, source) {
  if (source === 'yc') return parseYCPayload(payload);
  if (source === 'a16z') return parseA16zPayload(payload);
  return [];
}

export function toPortalEntry(seed) {
  const name = String(seed?.name ?? '').trim();
  const slug = String(seed?.ats_id ?? seed?.slug ?? '').trim().toLowerCase();
  const ats = String(seed?.ats ?? '').trim().toLowerCase();
  let careersUrl = '';

  if (slug && SLUG_RE.test(slug)) {
    if (ats === 'lever') careersUrl = `https://jobs.lever.co/${slug}`;
    else if (ats === 'ashby') careersUrl = `https://jobs.ashbyhq.com/${slug}`;
    else careersUrl = `https://job-boards.greenhouse.io/${slug}`;
  } else {
    careersUrl = validUrl(seed?.url);
  }

  return {
    name,
    careers_url: careersUrl,
    source: seed?.source,
  };
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.text();
}

export const SEED_SOURCES = {
  yc: {
    label: 'Y Combinator',
    async fetch() {
      const payload = await fetchJson('https://www.ycombinator.com/companies.json');
      return parseYCPayload(payload);
    },
  },
  a16z: {
    label: 'a16z portfolio',
    async fetch() {
      const html = await fetchText('https://a16z.com/portfolio/');
      return parseA16zPayload(html);
    },
  },
};
