import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--disable-gpu'] })
const results = []
for (const width of [1440, 1360, 1280, 1240, 1024, 768, 560, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  const top = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    navLinks: [...document.querySelectorAll('.nav-links .nav-link')].map((el) => ({ text: el.textContent?.trim(), h: Math.round(el.getBoundingClientRect().height) })),
    toggle: getComputedStyle(document.querySelector('.nav-toggle')).display,
    brandText: getComputedStyle(document.querySelector('.nav-brand-text')).display,
  }))
  await page.evaluate(() => window.scrollTo(0, 800))
  await page.waitForTimeout(500)
  await page.locator('.nav-item').first().hover().catch(() => undefined)
  await page.waitForTimeout(200)
  const scrolled = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    brandText: getComputedStyle(document.querySelector('.nav-brand-text')).display,
    navItems: document.querySelectorAll('.nav-links .nav-item').length,
    previews: document.querySelectorAll('.nav-links .nav-preview').length,
    activePill: (() => {
      const el = document.querySelector('.nav-link.is-active')
      return el ? getComputedStyle(el, '::before').opacity : null
    })(),
  }))
  results.push({ width, top, scrolled })
  await page.close()
}
console.log(JSON.stringify(results, null, 2))
await browser.close()
