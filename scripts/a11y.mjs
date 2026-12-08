import { chromium } from 'playwright-core'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const axePath = require.resolve('axe-core/axe.min.js')

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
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
      nodes: v.nodes.slice(0, 4).map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
  }
}

const reports = [await scan('home')]

await page.getByRole('button', { name: /Estructurado/i }).first().click()
await page.getByRole('menuitem', { name: /Modelo de comportamiento y datos/i }).click()
await page.waitForTimeout(1600)
reports.push(await scan('structured'))

await page.getByRole('button', { name: /Modelo orientado a objetos/i }).first().click()
await page.getByRole('menuitem', { name: /Clases/i }).click()
await page.waitForTimeout(1600)
reports.push(await scan('oop'))

await page.locator('#poo .diagram-feature button', { hasText: 'Ver original' }).first().click()
await page.waitForTimeout(400)
reports.push(await scan('lightbox'))

console.log(JSON.stringify(reports, null, 2))
await browser.close()
