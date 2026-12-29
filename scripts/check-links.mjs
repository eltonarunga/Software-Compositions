#!/usr/bin/env node
/**
 * Check external gallery, social, and asset URLs.
 * Classifications: OK, DEAD, RESTRICTED, UNCLEAR.
 * Exit 1 when any URL is DEAD. RESTRICTED and UNCLEAR do not fail the run.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE_FILES = [
  'constants.ts',
  'index.html',
  'App.tsx',
  ...fs.readdirSync(path.join(ROOT, 'components')).map((name) => path.join('components', name)),
];

const SKIP_HOSTS = new Set(['schema.org', 'www.w3.org']);
const PRECONNECT_HOSTS = new Set(['fonts.googleapis.com', 'fonts.gstatic.com']);
const UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36';

const DEAD_MARKERS = [
  'deployment not found',
  'deployment_not_found',
  'the deployment could not be found',
  'project not found',
  'no lovable project found',
  'this project does not exist',
  "this project doesn't exist",
  'app not found',
  'site not found',
  'project deleted',
  'app paused',
  'repl not found',
  "this app isn't live yet",
  'this app isnt live yet',
  '404: not_found',
  'artifact not found',
  'this artifact is no longer available',
  'show not found',
  "couldn't find that show",
  'sorry, this page isn\'t available',
  'this account doesn\'t exist',
  'this page doesn\'t exist',
];

const RESTRICTED_STATUSES = new Set([401, 403, 429, 999]);

function extractUrls(text) {
  const matches = text.match(/https?:\/\/[^\s"'`<>)\\]+/g) ?? [];
  return matches
    .map((raw) => raw.replace(/[.,;]+$/, ''))
    .map((url) => (url.includes('${') ? url.split('?')[0] : url))
    .filter((url) => {
      try {
        const parsed = new URL(url);
        if (SKIP_HOSTS.has(parsed.hostname)) return false;
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
        return true;
      } catch {
        return false;
      }
    });
}

function collectUrls() {
  const found = new Map();
  for (const relative of SOURCE_FILES) {
    const full = path.join(ROOT, relative);
    if (!fs.existsSync(full) || fs.statSync(full).isDirectory()) continue;
    const text = fs.readFileSync(full, 'utf8');
    for (const url of extractUrls(text)) {
      if (!found.has(url)) found.set(url, relative);
    }
  }
  return [...found.entries()].map(([url, source]) => ({ url, source }));
}

function classifyHttp({ status, finalUrl, body, error, hostname }) {
  if (error) {
    const message = error.toLowerCase();
    if (
      message.includes('enotfound') ||
      message.includes('nxdomain') ||
      message.includes('getaddrinfo') ||
      message.includes('econnrefused')
    ) {
      return 'DEAD';
    }
    if (message.includes('headers_overflow') || message.includes('und_err_headers_overflow')) {
      return 'RESTRICTED';
    }
    return 'UNCLEAR';
  }
  if (PRECONNECT_HOSTS.has(hostname) && (status === 404 || (status >= 200 && status < 400))) {
    return 'OK';
  }
  const blob = (body || '').toLowerCase();
  if (status === 404 || status === 410) return 'DEAD';
  if (DEAD_MARKERS.some((marker) => blob.includes(marker))) return 'DEAD';
  if (RESTRICTED_STATUSES.has(status)) return 'RESTRICTED';
  if (finalUrl && /accounts\.google\.com|\/login|\/signin|authwall|challenge/i.test(finalUrl)) {
    return 'RESTRICTED';
  }
  if (status >= 500) return 'UNCLEAR';
  if (status >= 400) return 'DEAD';
  return 'OK';
}

async function checkHttp(url) {
  const hostname = new URL(url).hostname;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': UA, Accept: '*/*' },
    });
    const body = await response.text();
    return {
      status: response.status,
      finalUrl: response.url,
      body: body.slice(0, 20000),
      error: null,
      classification: classifyHttp({
        status: response.status,
        finalUrl: response.url,
        body,
        error: null,
        hostname,
      }),
    };
  } catch (err) {
    const error =
      err?.name === 'AbortError'
        ? 'timeout'
        : String(err?.cause?.code || err?.cause?.message || err?.message || err);
    return {
      status: null,
      finalUrl: url,
      body: '',
      error,
      classification: classifyHttp({
        status: null,
        finalUrl: url,
        body: '',
        error,
        hostname,
      }),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    return null;
  }
}

async function checkBrowser(browser, url) {
  const context = await browser.newContext({
    userAgent: UA,
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 35000 });
    try {
      await page.waitForLoadState('networkidle', { timeout: 10000 });
    } catch {
      // Some apps never reach network idle.
    }
    await page.waitForTimeout(1200);
    const status = response ? response.status() : null;
    const finalUrl = page.url();
    const title = await page.title();
    const text = await page.evaluate(() => (document.body ? document.body.innerText : ''));
    const classification = classifyHttp({
      status,
      finalUrl,
      body: `${title}\n${text}`,
      error: null,
      hostname: new URL(url).hostname,
    });
    return { status, finalUrl, title, error: null, classification };
  } catch (err) {
    const error = String(err?.message || err);
    return {
      status: null,
      finalUrl: url,
      title: '',
      error,
      classification: classifyHttp({
        status: null,
        finalUrl: url,
        body: '',
        error,
        hostname: new URL(url).hostname,
      }),
    };
  } finally {
    await context.close();
  }
}

function combine(httpClass, browserClass) {
  if (!browserClass) return httpClass;
  // Rendered browser results win: a 200 shell can still be a deleted-app page.
  if (browserClass === 'DEAD') return 'DEAD';
  if (browserClass === 'OK') return 'OK';
  if (browserClass === 'RESTRICTED') return 'RESTRICTED';
  return httpClass;
}

async function mapPool(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  async function run() {
    while (next < items.length) {
      const index = next++;
      results[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()));
  return results;
}

const urls = collectUrls();
if (urls.length === 0) {
  console.error('No external URLs found.');
  process.exit(1);
}

const playwright = process.env.CHECK_LINKS_HTTP_ONLY === '1' ? null : await loadPlaywright();
let browser = null;
if (playwright) {
  try {
    browser = await playwright.chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });
  } catch (err) {
    console.warn(`Playwright Chromium unavailable (${err.message}). Falling back to HTTP checks.`);
  }
}

const rows = await mapPool(urls, browser ? 4 : 8, async (item) => {
  const http = await checkHttp(item.url);
  let browserResult = null;
  if (browser && !PRECONNECT_HOSTS.has(new URL(item.url).hostname)) {
    browserResult = await checkBrowser(browser, item.url);
  }
  const classification = combine(http.classification, browserResult?.classification);
  return {
    ...item,
    classification,
    httpStatus: http.status,
    browserStatus: browserResult?.status ?? null,
    finalUrl: browserResult?.finalUrl || http.finalUrl,
    error: browserResult?.error || http.error,
  };
});

if (browser) await browser.close();

const counts = { OK: 0, DEAD: 0, RESTRICTED: 0, UNCLEAR: 0 };
for (const row of rows) {
  counts[row.classification] += 1;
  const status = row.browserStatus ?? row.httpStatus ?? '-';
  console.log(`${row.classification.padEnd(10)} ${String(status).padStart(4)} ${row.url}`);
  if (row.finalUrl && row.finalUrl !== row.url) console.log(`           -> ${row.finalUrl}`);
  if (row.error) console.log(`           error: ${row.error}`);
}

console.log('');
console.log(
  `Checked ${rows.length} URLs: ${counts.OK} OK, ${counts.RESTRICTED} RESTRICTED, ${counts.UNCLEAR} UNCLEAR, ${counts.DEAD} DEAD`,
);

process.exit(counts.DEAD > 0 ? 1 : 0);
