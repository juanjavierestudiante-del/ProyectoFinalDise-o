import { chromium } from 'playwright-core'
import fs from 'node:fs'

const axe = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8')
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
await page.addScriptTag({ content: axe })

const scan = async () => {
  return await page.evaluate(async () => {
    const r = await window.axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
      },
    })
    return {
      violations: r.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 6).map((n) => n.target.join(' ')),
      })),
      passes: r.passes.length,
      incomplete: r.incomplete.length,
    }
  })
}

const out = {
  existingScript: JSON.parse(fs.readFileSync('audit/data/results/a11y.json', 'utf8')),
  featureScans: [],
  structuredFeatureScan: null,
  note:
    'Los escaneos «feature» desplazan el diagrama destacado al viewport antes de ejecutar axe; el script existente no lo hace y por eso no detecta el contraste.',
}

for (const tab of ['Casos de uso', 'Clases', 'Secuencia']) {
  await page.getByRole('tab', { name: tab, exact: true }).click()
  await page.waitForTimeout(700)
  await page.locator('#poo .diagram-feature').scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  out.featureScans.push({ tab, ...(await scan()) })
}

await page.evaluate(() => document.querySelector('#estructurado')?.scrollIntoView())
await page.waitForTimeout(700)
await page.getByRole('tab', { name: 'Modelo ambiental (contexto)', exact: true }).click()
await page.waitForTimeout(700)
await page.locator('#estructurado .diagram-feature').scrollIntoViewIfNeeded()
await page.waitForTimeout(800)
out.structuredFeatureScan = await scan()

fs.writeFileSync('audit/data/a11y-extra.json', JSON.stringify(out, null, 2))
console.log(JSON.stringify(out, null, 2))
await browser.close()
