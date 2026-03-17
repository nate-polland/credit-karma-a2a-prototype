#!/usr/bin/env node
/**
 * Record a click-through of the v2 prototype and save as a GIF.
 * Requires: dev server running (e.g. npm run dev:network on port 3030), Playwright installed.
 *
 * Usage: node scripts/record-demo-gif.js
 *        BASE_URL=http://localhost:3012 node scripts/record-demo-gif.js
 *
 * Output: prototype-demo.gif in the prototype folder (and frames in .demo-frames/)
 */

const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const BASE_URL = process.env.BASE_URL || "http://localhost:3030";
const VIEWPORT = { width: 390, height: 844 };
const FRAME_DIR = path.join(__dirname, "..", ".demo-frames");
const OUTPUT_GIF = path.join(__dirname, "..", "prototype-demo.gif");

// Delay between actions (ms) – steppers in app are ~1.2s per step
const WAIT_STEPPER = 7000;   // step 1 has 5 steps
const WAIT_STEPPER_2 = 6500; // step 2 has 5 steps
const WAIT_STEPPER_5 = 5500; // step 5 has 4 steps
const WAIT_AFTER_CLICK = 800;
const WAIT_BEFORE_SCREENSHOT = 400;

async function run() {
  const frames = [];
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  try {
    if (!fs.existsSync(FRAME_DIR)) fs.mkdirSync(FRAME_DIR, { recursive: true });

    // 1. Homepage
    await page.goto(`${BASE_URL}/v2`, { waitUntil: "networkidle" });
    await sleep(WAIT_BEFORE_SCREENSHOT);
    frames.push(await screenshot(page, "01-home", 0));

    // 2. Tap Credit Karma notification
    await page.getByRole("button", { name: /Credit Karma notification/i }).click();
    await sleep(WAIT_AFTER_CLICK);
    await sleep(WAIT_BEFORE_SCREENSHOT);
    frames.push(await screenshot(page, "02-stepper-1", 1));

    // 3. Wait for step 1 to resolve (CCU widget)
    await sleep(WAIT_STEPPER);
    frames.push(await screenshot(page, "03-ccu-widget", 2));

    // 4. Tap input to advance to step 2
    await page.getByRole("button", { name: /Chat input|tap to continue/i }).click();
    await sleep(WAIT_AFTER_CLICK);
    await sleep(WAIT_STEPPER_2);
    frames.push(await screenshot(page, "04-cash-flow", 3));

    // 5. Tap input -> step 3
    await page.getByRole("button", { name: /Chat input|tap to continue/i }).click();
    await sleep(WAIT_AFTER_CLICK + WAIT_BEFORE_SCREENSHOT);
    frames.push(await screenshot(page, "05-step3", 4));

    // 6. Tap input -> step 4
    await page.getByRole("button", { name: /Chat input|tap to continue/i }).click();
    await sleep(WAIT_AFTER_CLICK + WAIT_BEFORE_SCREENSHOT);
    frames.push(await screenshot(page, "06-step4", 5));

    // 7. Tap input -> step 5 (savings plan stepper then widget)
    await page.getByRole("button", { name: /Chat input|tap to continue/i }).click();
    await sleep(WAIT_AFTER_CLICK);
    await sleep(WAIT_STEPPER_5);
    frames.push(await screenshot(page, "07-savings-plan", 6));

    // 8. Tap input -> step 6 (envelope executed)
    await page.getByRole("button", { name: /Chat input|tap to continue/i }).click();
    await sleep(WAIT_AFTER_CLICK + WAIT_BEFORE_SCREENSHOT);
    frames.push(await screenshot(page, "08-envelope-done", 7));

    await browser.close();

    // Build GIF (use ffmpeg if available, else leave PNGs)
    const gifPath = await buildGif(frames);
    if (gifPath) {
      console.log("\n  Demo GIF saved: " + gifPath + "\n");
    } else {
      console.log("\n  Frames saved in .demo-frames/. Install ffmpeg and re-run to create prototype-demo.gif\n");
    }
  } catch (err) {
    await browser.close();
    console.error(err);
    process.exit(1);
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function screenshot(page, name, index) {
  const file = path.join(FRAME_DIR, `frame${String(index + 1).padStart(2, "0")}.png`);
  await page.screenshot({ path: file, type: "png" });
  return file;
}

async function buildGif(framePaths) {
  // Prefer ffmpeg if available (better quality)
  const { execSync } = require("child_process");
  try {
    execSync("ffmpeg -version", { stdio: "ignore" });
    execSync(
      `ffmpeg -y -framerate 1/2 -i "${path.join(FRAME_DIR, "frame%02d.png")}" -vf "scale=390:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=256[p];[s1][p]paletteuse" -loop 0 "${OUTPUT_GIF}"`,
      { stdio: "ignore", cwd: path.dirname(OUTPUT_GIF) }
    );
    return OUTPUT_GIF;
  } catch (_) {}

  // Fallback: Node (gifenc + sharp)
  try {
    const { GIFEncoder, quantize, applyPalette } = require("gifenc");
    const sharp = require("sharp");
    const first = await sharp(framePaths[0]).metadata();
    const w = Math.min(390, first.width || 390);
    const h = Math.round((first.height || 844) * (w / (first.width || 390)));
    const gif = GIFEncoder();
    for (const p of framePaths) {
      const { data } = await sharp(p)
        .resize(w, h)
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      const palette = quantize(data, 256);
      const index = applyPalette(data, palette);
      gif.writeFrame(index, w, h, { palette, delay: 2000 });
    }
    gif.finish();
    fs.writeFileSync(OUTPUT_GIF, Buffer.from(gif.bytes()));
    return OUTPUT_GIF;
  } catch (e) {
    return null;
  }
}

run();
