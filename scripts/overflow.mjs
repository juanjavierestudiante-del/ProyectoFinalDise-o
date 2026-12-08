import { chromium } from 'playwright-core'

const APP_URL = process.env.APP_URL ?? 'http://127.0.0.1:5173/'
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})

const tabs = [
  ['Casos de uso', 'casos-uso'],
  ['Clases', 'clases'],
  ['Secuencia', 'secuencia'],
  ['Estados', 'estados'],
  ['Actividades', 'actividades'],
  ['Arquitectura', 'arquitectura'],
]

const results = []

for (const width of [390, 768, 1024]) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 900 },
    deviceScaleFactor: 1,
  })
  await page.goto(APP_URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(900)

  const measure = async (label) => {
    const data = await page.evaluate(() => {
      const w = window.innerWidth
      const all = [...document.querySelectorAll('body *')]
      const offenders = all
        .filter((el) => {
          if (el.closest('.marquee, .scroll-world, .scroll-rail, .nav-preview, .lightbox, .dialog, .hero')) {
            return false
          }
          const r = el.getBoundingClientRect()
          return r.width > 0 && r.height > 0 && (r.right > w + 2 || r.left < -2)
        })
        .slice(0, 20)
        .map((el) => ({
          tag: el.tagName,
          cls: (el.getAttribute('class') || '').slice(0, 80),
          left: Math.round(el.getBoundingClientRect().left),
          right: Math.round(el.getBoundingClientRect().right),
          width: Math.round(el.getBoundingClientRect().width),
          text: (el.textContent || '').trim().slice(0, 50),
        }))
      const dfd = document.querySelector('#estructurado .diagram-feature .diagram-stage')
      const activeStage = document.querySelector('#poo .tab-panel .diagram-stage')
      return {
        innerWidth: w,
        docScrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        overflow: document.documentElement.scrollWidth > w + 1,
        dfdStage: dfd
          ? {
              clientWidth: dfd.clientWidth,
              scrollWidth: dfd.scrollWidth,
              overflowX: getComputedStyle(dfd).overflowX,
            }
          : null,
        activeStage: activeStage
          ? {
              clientWidth: activeStage.clientWidth,
              scrollWidth: activeStage.scrollWidth,
              overflowX: getComputedStyle(activeStage).overflowX,
            }
          : null,
        offenders,
      }
    })
    return { label, ...data }
  }

  const states = [await measure('base')]

  await page.evaluate(() => document.querySelector('#estructurado')?.scrollIntoView())
  await page.waitForTimeout(500)
  await page.getByRole('tab', { name: 'Modelo de comportamiento y datos', exact: true }).click()
  await page.waitForTimeout(900)
  states.push(await measure('structured-comportamiento'))

  await page.evaluate(() => document.querySelector('#poo')?.scrollIntoView())
  await page.waitForTimeout(500)
  for (const [tab, slug] of tabs) {
    await page.getByRole('tab', { name: tab, exact: true }).click()
    await page.waitForTimeout(600)
    states.push(await measure(`oop-${slug}`))
  }

  results.push({ width, states, anyOverflow: states.some((s) => s.overflow) })
  await page.close()
}

console.log(JSON.stringify(results, null, 2))
await browser.close()
