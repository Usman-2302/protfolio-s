/* eslint-disable @typescript-eslint/no-require-imports -- a plain Node script */
// Shoots the share card (/lab/share-card) into public/og.png. Run with the dev server on :3100.
const { chromium } = require(require("child_process").execSync("npm root -g").toString().trim() + "/playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto("http://localhost:3100/lab/share-card", { waitUntil: "networkidle" });
  await p.addStyleTag({ content: "nextjs-portal { display: none !important; }" }); // the dev badge
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  await p.locator("#card").screenshot({ path: "public/og.png" });
  await b.close();
})();
