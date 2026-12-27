/**
 * Quick visual check: screenshots the page at mobile + desktop viewports,
 * stress-tests a few narrow widths where flex layouts are most likely to
 * wrap/overflow (this is how the Apple/Amazon "Coming soon" pill overflow
 * bug and the InfoTooltip mobile clipping bug were both first caught), and
 * captures the InfoTooltip and the Spotify PreSaveModal in their open
 * states (both only render on interaction, so the default shots never see
 * them).
 *
 * Usage: start the app first (`npm run dev` or `npm run build && npm run
 * start`), then in another terminal: `npm run screenshot`.
 * Optionally override the target with BASE_URL=https://music.scmhall.blog.
 *
 * Output goes to scripts/out-*.png (gitignored — regenerate, don't commit).
 */
import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();

// Desktop, mobile, then a narrow-width sweep: 320 is the smallest common
// phone viewport (iPhone SE-class) and 360 the most common Android width,
// where the platform-row flex layout is under the most width pressure.
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
  { name: "width-360", width: 360, height: 900 },
  { name: "width-320", width: 320, height: 900 },
];

for (const { name, width, height } of viewports) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  // Stretch the window to the page's height, so the lazy-loaded embeds are
  // actually on screen and the fixed background covers the whole capture.
  const fullHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width, height: Math.max(height, fullHeight) });
  await page.waitForTimeout(3000);
  await page.screenshot({ path: `scripts/out-${name}.png` });

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(`${name}: ${overflow > 0 ? `FAIL, ${overflow}px sideways scroll` : "OK"}`);

  // Third-party frames can come out blank in the page shot even when they
  // work, so capture each one on its own too.
  const frames = await page.locator("iframe:visible").all();
  for (const [i, frame] of frames.entries()) {
    await frame.screenshot({ path: `scripts/out-${name}-embed-${i + 1}.png` });
  }
}

// InfoTooltip open state, at the 390 mobile width — the tooltip's own
// positioning (right-anchored so it doesn't clip off narrow screens) can
// only be checked while it's actually open.
const tooltipPage = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});
await tooltipPage.goto(baseUrl, { waitUntil: "networkidle" });
// Pre-release only: the tooltip isn't rendered once the EP is out.
const tooltipButton = tooltipPage.getByRole("button", { name: /why the exact time/i });
if (await tooltipButton.count()) {
  await tooltipButton.click();
  await tooltipPage.screenshot({ path: "scripts/out-tooltip-open.png", fullPage: true });
}

// PreSaveModal open state — checks the glassmorphism backdrop blur and the
// dialog's centering (Tailwind's preflight zeroes the margin the browser
// normally uses to center a native <dialog>, so this is worth re-checking
// visually whenever the modal's styling changes).
const modalPage = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});
await modalPage.goto(baseUrl, { waitUntil: "networkidle" });
const preSaveButton = modalPage.getByRole("button", { name: /pre-save spotify/i });
if (await preSaveButton.count()) {
  await preSaveButton.click();
  // Show.co's widget loads inside the iframe on its own schedule (out of our
  // control) — give it a bit longer than our own UI needs so the shot
  // consistently shows real content rather than a mid-load blank frame.
  await modalPage.waitForTimeout(1200);
  await modalPage.screenshot({ path: "scripts/out-modal-open.png" });
}

await browser.close();
console.log("Saved screenshots to scripts/out-*.png");
