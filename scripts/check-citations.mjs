// Verify citation/provenance URLs are reachable. Read-only. Not run at runtime; a build-time audit.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../data/supplements.json", import.meta.url), "utf8"));
const urls = new Set();
for (const s of data) {
  if (s.provenance) urls.add(s.provenance);
  for (const c of s.citations ?? []) urls.add(c.url);
}

const list = [...urls];
const results = [];
let idx = 0;
const CONCURRENCY = 8;

async function check(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "user-agent": "apothecary-citation-check" },
    });
    if (res.status === 405 || res.status === 501 || res.status === 403) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: ctrl.signal,
        headers: { "user-agent": "apothecary-citation-check" },
      });
    }
    return { url, status: res.status, ok: res.ok };
  } catch (e) {
    return { url, status: 0, ok: false, error: String(e.message || e) };
  } finally {
    clearTimeout(t);
  }
}

async function worker() {
  while (idx < list.length) {
    const i = idx++;
    results.push(await check(list[i]));
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, worker));

const ok = results.filter((r) => r.ok).length;
const forbidden = results.filter((r) => r.status === 403);
const failed = results.filter((r) => !r.ok);
console.log(`total ${results.length} ok ${ok} 403 ${forbidden.length} failed ${failed.length}`);
for (const f of failed.slice(0, 40)) console.log(`${f.status} ${f.url} ${f.error ?? ""}`);
// Do not fail the build on 403; report. Fail only on network-invalid URLs.
const invalid = results.filter((r) => r.status === 0);
if (invalid.length) {
  console.error(`invalid/unreachable ${invalid.length}`);
  process.exit(1);
}
