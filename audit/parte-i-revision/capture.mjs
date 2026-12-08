import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const phase = process.argv[2] === 'after' ? 'after' : 'before'
const ROOT = '/home/javier/ProyectoFinalDiseño'
const OUT = path.join(ROOT, 'audit', 'parte-i-revision', phase)
const BASE = process.env.APP_URL ?? 'http://127.0.0.1:5173/'
fs.mkdirSync(OUT, { recursive: true })

const widths = [
  { w: 1440, h: 900 },
  { w: 1024, h: 768 },
  { w: 768, h: 1024 },
  { w: 390, h: 844 },
]

const captures = []
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})

async function shot(page, width, name) {
  await page.mouse.move(0, 0)
  const file = `${width}-${name}.jpg`
  await page.screenshot({
    path: path.join(OUT, file),
    type: 'jpeg',
    quality: 78,
    animations: 'disabled',
    caret: 'hide',
  })
  captures.push({ width, name, file })
}

async function scrollDialogTo(page, text) {
  const dialog = page.locator('[role="dialog"]').first()
  const node = dialog.getByText(text, { exact: true }).first()
  if (await node.count()) {
    await node.scrollIntoViewIfNeeded()
    await page.waitForTimeout(350)
  }
}

for (const { w, h } of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(900)

  await page.evaluate(() => document.querySelector('#introduccion')?.scrollIntoView())
  await page.waitForTimeout(500)
  await shot(page, w, 'parte-i-section')

  await page.getByRole('button', { name: 'Leer Parte I completa', exact: true }).click()
  await page.waitForTimeout(700)
  await shot(page, w, 'parte-i-modal-top')

  const modalMetrics = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"]')
    const body = d?.querySelector('.dialog-body')
    const h2 = d?.querySelector('.prose h2')
    const h3 = d?.querySelector('.prose h3')
    const h4 = d?.querySelector('.prose h4')
    const th = d?.querySelector('.prose th')
    const style = (el) => el ? {
      color: getComputedStyle(el).color,
      size: getComputedStyle(el).fontSize,
      weight: getComputedStyle(el).fontWeight,
      bg: getComputedStyle(el).backgroundColor,
    } : null
    return {
      dialogWidth: d?.getBoundingClientRect().width,
      dialogHeight: d?.getBoundingClientRect().height,
      bodyClientHeight: body?.clientHeight,
      bodyScrollHeight: body?.scrollHeight,
      h2: style(h2), h3: style(h3), h4: style(h4), th: style(th),
      hasCover: Boolean(d?.querySelector('.parte-i-cover')),
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
    }
  })

  await scrollDialogTo(page, 'Tabla de contenido')
  await shot(page, w, 'parte-i-toc')
  const toc = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"]')
    const lists = d?.querySelectorAll('.prose ul')
    return { lists: lists?.length, items: lists?.[0]?.querySelectorAll('li').length, text: lists?.[0]?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 240) }
  })

  await scrollDialogTo(page, '1.7 Método, medios e instrumentos de investigación')
  await shot(page, w, 'parte-i-method')

  await scrollDialogTo(page, 'Tabla 1')
  await shot(page, w, 'parte-i-table')

  await scrollDialogTo(page, '1.8 Planificación de actividades')
  await shot(page, w, 'parte-i-planning')

  await scrollDialogTo(page, 'Tabla 2')
  await shot(page, w, 'parte-i-schedule')

  await scrollDialogTo(page, 'Figura 1')
  await shot(page, w, 'parte-i-figure-1')
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)

  // Tree dialog
  const treeButton = page.getByRole('button', { name: /Ver árbol original/i }).first()
  await treeButton.scrollIntoViewIfNeeded()
  await treeButton.click()
  await page.waitForTimeout(500)
  await shot(page, w, 'parte-i-tree-dialog')
  const tree = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"]')
    const img = d?.querySelector('img')
    return { dialogWidth: d?.getBoundingClientRect().width, imgWidth: img?.getBoundingClientRect().width, natural: img?.naturalWidth }
  })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)

  // Gantt dialog
  const ganttButton = page.getByRole('button', { name: /Ver planificación/i }).first()
  await ganttButton.scrollIntoViewIfNeeded()
  await ganttButton.click()
  await page.waitForTimeout(500)
  await shot(page, w, 'parte-i-gantt-dialog')
  const gantt = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"]')
    const img = d?.querySelector('img')
    return { dialogWidth: d?.getBoundingClientRect().width, imgWidth: img?.getBoundingClientRect().width, natural: img?.naturalWidth }
  })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)

  captures.push({ width: w, summary: { modalMetrics, toc, tree, gantt } })
  await page.close()
}

fs.writeFileSync(path.join(OUT, 'metrics.json'), JSON.stringify(captures, null, 2))
console.log(`Capturas Parte I ${phase}: ${captures.filter((c) => c.file).length}`)
console.log(`Directorio: ${OUT}`)
await browser.close()
