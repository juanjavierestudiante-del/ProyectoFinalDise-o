import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu'] })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push(e.message))
await page.goto('file:///home/javier/ProyectoFinalDiseño/audit/index.html', { waitUntil: 'load' })
await page.waitForTimeout(1200)
const info = await page.evaluate(() => {
  const imgs = Array.from(document.images)
  return {
    title: document.title,
    imgs: imgs.length,
    base64: imgs.filter((i) => i.src.startsWith('data:image/jpeg;base64,')).length,
    external: imgs.filter((i) => !i.src.startsWith('data:')).map((i) => i.src).slice(0, 5),
    compare: Array.from(document.querySelectorAll('.compare')).map((el) => el.querySelectorAll('img').length),
    sections: document.querySelectorAll('main section').length,
    toc: document.querySelectorAll('.toc a').length,
    bodyText: document.body.innerText.length,
  }
})
console.log(JSON.stringify({ info, errors }, null, 2))
await page.locator('.shot-btn').first().click()
await page.waitForTimeout(400)
const lightbox = await page.evaluate(() => ({
  open: document.getElementById('lightbox').classList.contains('open'),
  img: document.getElementById('lb-img').src.slice(0, 30),
  caption: document.getElementById('lb-caption').textContent,
}))
console.log(JSON.stringify({ lightbox }))
await page.screenshot({ path: '/tmp/opencode/screens/audit-report-top.png' })
await page.keyboard.press('Escape')
await page.waitForTimeout(300)
await page.screenshot({ path: '/tmp/opencode/screens/audit-report-full-top.png' })
await browser.close()
