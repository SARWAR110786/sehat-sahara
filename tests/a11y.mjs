// Accessibility smoke test: runs axe on every page in light and dark mode.
// Usage: BASE=http://localhost:3000 node tests/a11y.mjs
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const BASE = process.env.BASE || "http://localhost:3000";
const PATHS = ["/", "/work", "/community", "/approach", "/partner", "/saathi", "/privacy", "/roman", "/sd"];
const browser = await chromium.launch();
let failed = 0;
for (const scheme of ["light", "dark"]) {
  const ctx = await browser.newContext({ colorScheme: scheme, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const p of PATHS) {
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    for (const v of r.violations) {
      failed++;
      console.log(`[${scheme}] ${p}  ${v.id} (${v.impact}) x${v.nodes.length}: ${v.help}`);
      for (const n of v.nodes.slice(0, 3)) console.log("     ", n.target.join(" "), n.failureSummary?.split("\n")[1] ?? "");
    }
  }
  await ctx.close();
}
await browser.close();
console.log(failed ? `${failed} violation groups` : "No axe violations");
process.exit(failed ? 1 : 0);
