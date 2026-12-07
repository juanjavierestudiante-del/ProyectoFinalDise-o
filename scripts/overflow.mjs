import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--disable-gpu'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 })
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
const data = await page.evaluate(() => {
  const w = window.innerWidth
  const all = [...document.querySelectorAll('*')]
  return {
    innerWidth: w,
    docScrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    offenders: all
      .map((el) => {
        const r = el.getBoundingClientRect()
        return { tag: el.tagName, cls: (el.getAttribute('class') || '').slice(0, 80), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), text: (el.textContent || '').trim().slice(0, 40) }
      })
      .filter((x) => x.right > w + 2 || x.left < -2)
      .slice(0, 40),
  }
})
console.log(JSON.stringify(data, null, 2))
await browser.close()
