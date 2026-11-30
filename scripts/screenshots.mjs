// Capture real screenshots from a local production server. No external service. Requires `npm run build` first.
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const PORT = 3100;
const BASE = `http://localhost:${PORT}`;
const OUT = fileURLToPath(new URL("../docs/screenshots/", import.meta.url));
mkdirSync(OUT, { recursive: true });

const server = spawn("npx", ["next", "start", "-p", String(PORT)], { shell: true, stdio: "ignore" });

async function waitReady(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      /* not ready */
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("server not ready");
}

try {
  await waitReady(`${BASE}/api/health`);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });

  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${OUT}01-home.png`, fullPage: true });

  await page.goto(`${BASE}/supplements/zinc-picolinate`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${OUT}02-monograph.png`, fullPage: true });

  await page.goto(`${BASE}/protocol`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${OUT}03-protocol.png`, fullPage: true });

  // social preview 1280x640
  const sp = await browser.newPage({ viewport: { width: 1280, height: 640 }, colorScheme: "dark" });
  await sp.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await sp.screenshot({ path: `${OUT}social-preview.png` });

  await browser.close();
  console.log("screenshots written to", OUT);
} finally {
  server.kill();
}
