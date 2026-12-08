import { chromium } from 'playwright-core'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const axePath = require.resolve('axe-core/axe.min.js')
const APP_URL = process.env.APP_URL ?? 'http://127.0.0.1:5173/'

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(APP_URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(1600)
await page.addScriptTag({ path: axePath })

const scan = async (label) => {
  const result = await page.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
      },
    })
  })
  return {
    label,
    violations: result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.slice(0, 8).map((n) => ({
        target: n.target,
        html: n.html,
        summary: n.failureSummary,
      })),
    })),
  }
}

const reports = [await scan('home')]

// Part I cover and full document modal.
await page.evaluate(() => document.querySelector('#introduccion')?.scrollIntoView())
await page.waitForTimeout(500)
await page.getByRole('button', { name: 'Leer Parte I completa', exact: true }).click()
await page.waitForTimeout(900)
reports.push(await scan('parte-i-modal'))
await page.keyboard.press('Escape')
await page.waitForTimeout(400)

// Structured: scan both the tab top and the featured diagram in view.
await page.getByRole('button', { name: /Estructurado/i }).first().click()
await page.getByRole('menuitem', { name: /Modelo de comportamiento y datos/i }).click()
await page.waitForTimeout(1600)
reports.push(await scan('structured'))

await page.locator('#estructurado .diagram-feature').scrollIntoViewIfNeeded()
await page.waitForTimeout(1600)
reports.push(await scan('structured-feature'))

// OOP: every tab is activated and its content is scrolled into view.
await page.getByRole('button', { name: /Orientado a objetos/i }).first().click()
await page.waitForTimeout(500)

const tabs = [
  ['Casos de uso', 'casos-uso'],
  ['Clases', 'clases'],
  ['Secuencia', 'secuencia'],
  ['Estados', 'estados'],
  ['Actividades', 'actividades'],
  ['Arquitectura', 'arquitectura'],
]

for (const [tab, slug] of tabs) {
  await page.getByRole('tab', { name: tab, exact: true }).click()
  await page.waitForTimeout(900)
  await page.locator('#poo .tab-panel').scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  const feature = page.locator('#poo .diagram-feature').first()
  if (await feature.count()) {
    await feature.scrollIntoViewIfNeeded()
    await page.waitForTimeout(1400)
  }
  reports.push(await scan(`oop-${slug}`))
}

await page.getByRole('tab', { name: 'Clases', exact: true }).click()
await page.waitForTimeout(600)
await page.locator('#poo .tab-panel').scrollIntoViewIfNeeded()
await page.waitForTimeout(400)
await page.locator('#poo .tab-panel button.card').first().click()
await page.waitForTimeout(700)
reports.push(await scan('oop-class-modal'))
await page.keyboard.press('Escape')
await page.waitForTimeout(400)

await page.getByRole('tab', { name: 'Casos de uso', exact: true }).click()
await page.waitForTimeout(700)
await page.locator('#poo .diagram-feature').scrollIntoViewIfNeeded()
await page.waitForTimeout(500)
await page.locator('#poo .diagram-feature button', { hasText: 'Ver original' }).first().click()
await page.waitForTimeout(500)
reports.push(await scan('lightbox'))

console.log(JSON.stringify(reports, null, 2))
await browser.close()
