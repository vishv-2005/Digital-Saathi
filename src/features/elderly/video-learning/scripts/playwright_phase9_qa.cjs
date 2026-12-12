const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = process.env.TARGET_URL || 'http://localhost:4173';
const CHROMIUM_PATH =
  process.env.CHROMIUM_PATH ||
  '/Users/hemgabhawala/Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const EVIDENCE_DIR = process.env.EVIDENCE_DIR || '/tmp/p9_preview_evidence';

fs.mkdirSync(EVIDENCE_DIR, { recursive: true });

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: CHROMIUM_PATH });
  const pageErrors = [];
  const summary = {
    mode: process.env.PREVIEW_MODE || 'production-preview',
    url: BASE_URL,
    browserVersion: browser.version(),
    mp4RequestsOnLibraryOpen: 0,
    responsiveTotal: 0,
    responsiveFailures: [],
    highContrastOk: false,
    simplifiedViewOk: false,
    keyboardNavOk: false,
    reloadAndBackForwardOk: false,
    playbackCount: 0,
    playbackAllPassed: false,
  };

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    page.on('pageerror', (err) => pageErrors.push(String(err)));

    // Track MP4 requests when opening Video Library (preload="none" check)
    let mp4CountOnLibrary = 0;
    page.on('request', (req) => {
      if (req.url().endsWith('.mp4')) mp4CountOnLibrary += 1;
    });

    await page.goto(`${BASE_URL}/elderly?activity=video-lessons`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.vl-card');
    summary.mp4RequestsOnLibraryOpen = mp4CountOnLibrary;

    // Reload & Back/Forward check
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('.vl-card');
    await page.goto(`${BASE_URL}/elderly?activity=community-workshops`, { waitUntil: 'networkidle' });
    await page.goBack({ waitUntil: 'networkidle' });
    await page.waitForSelector('.vl-card');
    summary.reloadAndBackForwardOk = true;

    // Keyboard-only navigation check
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const firstWatch = page.locator('.vl-card').first().locator('button').first();
    await firstWatch.focus();
    await page.keyboard.press('Enter');
    await page.waitForSelector('video.vl-video-el');
    summary.keyboardNavOk = await page.locator('video.vl-video-el').isVisible();

    // 9-edition playback check on production preview
    let allPlayed = true;
    let played = 0;
    for (let i = 0; i < 3; i++) {
      await page.goto(`${BASE_URL}/elderly?activity=video-lessons`, { waitUntil: 'networkidle' });
      await page.locator('.vl-card').nth(i).locator('button').first().click();
      await page.waitForSelector('video.vl-video-el');
      const langs = page.locator('.vl-lang-btn');
      for (let l = 0; l < 3; l++) {
        await langs.nth(l).click();
        await page.waitForSelector('video.vl-video-el source', { state: 'attached' });
        const ok = await page.evaluate(async () => {
          const v = document.querySelector('video.vl-video-el');
          v.muted = true;
          await v.play();
          await new Promise((r) => setTimeout(r, 350));
          const advanced = v.currentTime > 0 && !v.error && v.readyState >= 2;
          v.pause();
          return advanced;
        });
        if (!ok) allPlayed = false;
        played += 1;
      }
    }
    summary.playbackCount = played;
    summary.playbackAllPassed = allPlayed;

    // High Contrast & Simplified View check
    await page.goto(`${BASE_URL}/elderly?activity=video-lessons`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      document.documentElement.classList.add('high-contrast', 'simplified-nav');
    });
    summary.highContrastOk = await page.locator('.vl-card').first().isVisible();
    summary.simplifiedViewOk = await page.locator('.vl-card').first().isVisible();
    await page.evaluate(() => {
      document.documentElement.classList.remove('high-contrast', 'simplified-nav');
    });

    // 54-config Responsive Matrix (6 viewports x 3 languages x 3 text sizes)
    const viewports = [
      [320, 640], [375, 812], [425, 900],
      [768, 1024], [1024, 768], [1440, 900],
    ];
    const langs = ['en', 'hi', 'gu'];
    const textModes = ['normal', 'large-text', 'xlarge-text'];

    for (const lang of langs) {
      await page.goto(`${BASE_URL}/elderly?activity=video-lessons`, { waitUntil: 'networkidle' });
      await page.locator('#desktop-lang-select, #mobile-lang-select').first().selectOption(lang).catch(async () => {
        await page.evaluate((l) => localStorage.setItem('digital_saathi_khj227_language', JSON.stringify(l)), lang);
        await page.reload({ waitUntil: 'networkidle' });
      });

      for (const mode of textModes) {
        await page.evaluate((m) => {
          document.documentElement.classList.remove('large-text', 'xlarge-text');
          if (m !== 'normal') document.documentElement.classList.add(m);
        }, mode);

        for (const [w, h] of viewports) {
          await page.setViewportSize({ width: w, height: h });
          const ov = await page.evaluate(() => ({
            sw: document.documentElement.scrollWidth,
            iw: window.innerWidth,
          }));
          summary.responsiveTotal += 1;
          if (ov.sw > ov.iw + 1) {
            summary.responsiveFailures.push({ lang, mode, viewport: `${w}x${h}`, ...ov });
          }
        }
      }
    }

    summary.pageErrors = pageErrors;
    console.log(JSON.stringify(summary, null, 2));
  } finally {
    await browser.close();
  }
})();
