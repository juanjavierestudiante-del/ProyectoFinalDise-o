import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const phase = process.argv[2] === 'after' ? 'after' : 'before'
const ROOT = '/home/javier/ProyectoFinalDiseño'
const OUT = path.join(ROOT, 'audit', 'fase-2', phase)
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
    quality: 76,
    animations: 'disabled',
    caret: 'hide',
  })
  captures.push({ width, name, file })
}

async function scrollPanel(page) {
  await page.evaluate(() => {
    const el = document.querySelector('#poo .tab-panel')
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80)
  })
  await page.waitForTimeout(700)
}

for (const { w, h } of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)

  const metrics = await page.evaluate(() => ({
    docWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
  }))

  await shot(page, w, 'home')

  // Parte I modal
  await page.evaluate(() => document.querySelector('#introduccion')?.scrollIntoView())
  await page.waitForTimeout(500)
  await page.getByRole('button', { name: 'Leer Parte I completa', exact: true }).click()
  await page.waitForTimeout(700)
  await shot(page, w, 'parte-i-modal')
  const partI = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"]')
    const body = d?.querySelector('.dialog-body')
    return {
      dialogWidth: d?.getBoundingClientRect().width,
      dialogHeight: d?.getBoundingClientRect().height,
      bodyClientHeight: body?.clientHeight,
      bodyScrollHeight: body?.scrollHeight,
      coverH3: d?.querySelectorAll('.prose h3').length,
      hasCover: Boolean(d?.querySelector('.parte-i-cover')),
    }
  })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)

  // Structured DFD
  await page.evaluate(() => document.querySelector('#estructurado')?.scrollIntoView())
  await page.waitForTimeout(500)
  await page.getByRole('tab', { name: 'Modelo de comportamiento y datos', exact: true }).click()
  await page.waitForTimeout(900)
  await page.evaluate(() => {
    const el = document.querySelector('#estructurado .diagram-feature .diagram-stage')
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80)
  })
  await page.waitForTimeout(600)
  await shot(page, w, 'structured-dfd')
  const dfd = await page.evaluate(() => {
    const stage = document.querySelector('#estructurado .diagram-feature .diagram-stage')
    const tabs = document.querySelector('#estructurado .tabs')
    return {
      stageClient: stage?.clientWidth,
      stageScroll: stage?.scrollWidth,
      tabsHeight: tabs?.getBoundingClientRect().height,
    }
  })

  // OOP tabs and panels
  await page.evaluate(() => document.querySelector('#poo')?.scrollIntoView())
  await page.waitForTimeout(600)
  await shot(page, w, 'oop-tabs')
  const tabs = await page.evaluate(() => {
    const el = document.querySelector('#poo .tabs')
    const rows = el ? new Set(Array.from(el.querySelectorAll('.tab')).map((t) => Math.round(t.getBoundingClientRect().top))).size : 0
    return { tabsHeight: el?.getBoundingClientRect().height, rows, tabsScrollWidth: el?.scrollWidth, tabsClientWidth: el?.clientWidth }
  })

  const panels = [
    ['Casos de uso', 'oop-casos'],
    ['Clases', 'oop-clases'],
    ['Secuencia', 'oop-secuencia'],
    ['Estados', 'oop-estados'],
    ['Actividades', 'oop-actividades'],
    ['Arquitectura', 'oop-arquitectura'],
  ]
  const panelMetrics = {}
  for (const [tab, name] of panels) {
    await page.getByRole('tab', { name: tab, exact: true }).click()
    await page.waitForTimeout(700)
    await scrollPanel(page)
    await shot(page, w, name)
    panelMetrics[name] = await page.evaluate(() => {
      const feature = document.querySelector('#poo .diagram-feature')
      const card = document.querySelector('#poo .diagram-card')
      const stage = feature?.querySelector('.diagram-stage') ?? card?.querySelector('.diagram-stage')
      return {
        featureTitle: feature?.querySelector('.diagram-body h3')?.textContent?.trim(),
        panelTitle: feature?.parentElement?.querySelector('h3')?.textContent?.trim(),
        stageClient: stage?.clientWidth,
        stageScroll: stage?.scrollWidth,
      }
    })
  }

  // Class detail
  await page.getByRole('tab', { name: 'Clases', exact: true }).click()
  await page.waitForTimeout(600)
  await scrollPanel(page)
  await page.locator('#poo .tab-panel button.card').first().click()
  await page.waitForTimeout(600)
  await shot(page, w, 'oop-class-detail')
  const classModal = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"]')
    const h2s = d ? Array.from(d.querySelectorAll('h2')).map((x) => x.textContent?.trim()) : []
    return { dialogWidth: d?.getBoundingClientRect().width, dialogHeight: d?.getBoundingClientRect().height, h2s }
  })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)

  // OOP lightbox
  await page.getByRole('tab', { name: 'Casos de uso', exact: true }).click()
  await page.waitForTimeout(600)
  await scrollPanel(page)
  await page.locator('#poo .diagram-feature button', { hasText: 'Ver original' }).first().click()
  await page.waitForTimeout(600)
  await shot(page, w, 'oop-lightbox')
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)

  // Navbar/mobile menu
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(600)
  if (w >= 1440) {
    await page.locator('.nav-dropdown').nth(1).locator('.nav-link').click()
    await page.waitForTimeout(400)
    await shot(page, w, 'nav-oop')
    const menu = await page.evaluate(() => {
      const el = document.querySelector('.nav-dropdown.is-open .nav-menu')
      return el ? { width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height } : null
    })
    await page.mouse.click(8, 500)
    await page.waitForTimeout(300)
    captures[captures.length - 1].menu = menu
  } else {
    await page.locator('.nav-toggle').click()
    await page.waitForTimeout(400)
    await shot(page, w, 'mobile-menu')
    await page.locator('#mobile-menu .nav-mobile-link', { hasText: 'Modelo orientado a objetos' }).click()
    await page.waitForTimeout(300)
    await shot(page, w, 'mobile-menu-oop')
    await page.locator('.nav-toggle').click()
    await page.waitForTimeout(300)
  }

  // Footer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForTimeout(600)
  await shot(page, w, 'footer')

  captures.push({
    width: w,
    summary: {
      ...metrics,
      dfd,
      tabs,
      panelMetrics,
      partI,
      classModal,
      consoleErrors: errors,
    },
  })
  await page.close()
}

fs.writeFileSync(path.join(OUT, 'metrics.json'), JSON.stringify(captures, null, 2))
console.log(`Capturas ${phase}: ${captures.filter((c) => c.file).length}`)
console.log(`Directorio: ${OUT}`)
await browser.close()
