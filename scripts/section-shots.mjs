import { chromium } from 'playwright-core'
import fs from 'node:fs'

const OUT = '/tmp/opencode/screens'
fs.mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1000)

const shots = [
  ['#introduccion .problem-grid', '10-problems'],
  ['#introduccion .objectives', '11-objectives'],
  ['#marco-teorico .module-grid', '12-modules'],
  ['#marco-teorico .stack-grid', '13-stack'],
  ['#estructurado .diagram-feature', '14-structured-context'],
  ['#poo .card', '15-poo-cards'],
  ['#cierre .closing-grid', '16-closing'],
]

for (const [selector, name] of shots) {
  const el = page.locator(selector).first()
  await el.scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${OUT}/${name}.png` })
}

// comportamiento tab + DFD grid
await page.getByRole('button', { name: /Estructurado/i }).first().click()
await page.getByRole('menuitem', { name: /Modelo de comportamiento y datos/i }).click()
await page.waitForTimeout(900)
await page.locator('#estructurado .diagram-grid').first().scrollIntoViewIfNeeded()
await page.waitForTimeout(700)
await page.screenshot({ path: `${OUT}/17-dfd-grid.png` })

await page.getByRole('button', { name: /Modelo orientado a objetos/i }).first().click()
await page.getByRole('menuitem', { name: /Secuencia/i }).first().click()
await page.waitForTimeout(900)
await page.locator('#poo .diagram-feature').first().scrollIntoViewIfNeeded()
await page.waitForTimeout(700)
await page.screenshot({ path: `${OUT}/18-sequence.png` })

console.log('shots done')
await browser.close()
