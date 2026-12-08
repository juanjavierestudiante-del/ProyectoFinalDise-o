import { chromium } from 'playwright-core'
import fs from 'node:fs'

const OUT = '/tmp/opencode/screens'
fs.mkdirSync(OUT, { recursive: true })
const APP_URL = process.env.APP_URL ?? 'http://127.0.0.1:5173/'

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})

const errors = []
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(`console: ${message.text()}`)
})
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

await page.goto(APP_URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(900)

const report = {}
report.sections = await page.locator('#caratula, #introduccion, #marco-teorico, #estructurado, #poo, #cierre').count()
report.navLinks = await page.locator('.nav-links .nav-link').count()
report.navIcons = await page.locator('.nav-links .nav-icon').count()
report.navPreviews = await page.locator('.nav-links .nav-preview').count()
report.badgeRemoved = (await page.locator('.nav-badge').count()) === 0
report.brandVisibleTop = await page.locator('.nav-brand-text').isVisible()
report.navLinkHeights = await page.locator('.nav-links .nav-link').evaluateAll((els) =>
  els.map((el) => Math.round(el.getBoundingClientRect().height)),
)
report.overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)

// Hover every nav item and inspect its preview.
const previews = []
const items = page.locator('.nav-links .nav-item')
for (let index = 0; index < (await items.count()); index += 1) {
  const item = items.nth(index)
  await item.hover()
  await page.waitForTimeout(250)
  const preview = item.locator('.nav-preview')
  const box = await preview.boundingBox()
  previews.push({
    index,
    visible: await preview.isVisible(),
    width: box?.width,
    height: box?.height,
    quickLinks: await preview.locator('.nav-preview-links button').count(),
    hint: (await preview.locator('.nav-preview-hint').count()) > 0,
  })
}
report.previews = previews

// Screenshot structured and POO hover previews.
await items.nth(3).hover()
await page.waitForTimeout(300)
await page.screenshot({ path: `${OUT}/20-nav-hover-dfd.png` })
await items.nth(4).hover()
await page.waitForTimeout(300)
await page.screenshot({ path: `${OUT}/21-nav-hover-poo.png` })

// Simple navigation links.
const gotoLink = async (label) => {
  await page.getByRole('button', { name: new RegExp(label, 'i') }).first().click()
  await page.waitForTimeout(900)
  return page.evaluate(() => ({
    y: Math.round(window.scrollY),
    active: document.querySelector('.nav-link.is-active')?.textContent?.trim() ?? '',
  }))
}
report.introNav = await gotoLink('Introducción')
report.theoryNav = await gotoLink('Marco Teórico')
report.coverNav = await gotoLink('Carátula')

// Structured: hover quick link + click dropdown menu item.
const structuredItem = page.locator('.nav-dropdown').first()
await structuredItem.hover()
await page.waitForTimeout(250)
await structuredItem.locator('.nav-preview-links button', { hasText: 'Comportamiento' }).click()
await page.waitForTimeout(900)
report.structuredQuickLink = await page
  .getByRole('tab', { name: 'Modelo de comportamiento y datos' })
  .getAttribute('aria-selected')
await page.waitForFunction(
  () =>
    document.querySelector('.nav-link.is-active')?.textContent?.toLowerCase().includes('estructurado'),
  null,
  { timeout: 5000 },
)
await page.waitForTimeout(500)
report.structuredActivePill = await page.evaluate(() => {
  const el = document.querySelector('.nav-link.is-active')
  return el ? getComputedStyle(el, '::before').opacity : null
})

await page.getByRole('button', { name: /Estructurado/i }).first().click()
await page.waitForTimeout(250)
await page.getByRole('menuitem', { name: /Modelo Ambiental/i }).click()
await page.waitForTimeout(900)
report.structuredMenuClick = await page
  .getByRole('tab', { name: 'Modelo ambiental (contexto)' })
  .getAttribute('aria-selected')

// POO: hover quick link + click dropdown menu item.
const oopItem = page.locator('.nav-dropdown').last()
await oopItem.hover()
await page.waitForTimeout(250)
await oopItem.locator('.nav-preview-links button', { hasText: 'Clases' }).click()
await page.waitForTimeout(900)
report.oopQuickLink = await page
  .getByRole('tab', { name: 'Clases' })
  .getAttribute('aria-selected')

await page.getByRole('button', { name: /Modelo orientado a objetos/i }).first().click()
await page.waitForTimeout(250)
await page.getByRole('menuitem', { name: /Secuencia/i }).first().click()
await page.waitForTimeout(900)
report.oopMenuClick = await page
  .getByRole('tab', { name: 'Secuencia' })
  .getAttribute('aria-selected')

// Lightbox from OOP.
await page.locator('#poo .diagram-feature button', { hasText: 'Ver original' }).first().click()
await page.waitForTimeout(350)
report.lightbox = await page.locator('.lightbox-header p').innerText()
await page.screenshot({ path: `${OUT}/22-lightbox.png` })
await page.keyboard.press('Escape')
await page.waitForTimeout(300)

// Data dictionary.
await page.getByRole('button', { name: /Estructurado/i }).first().click()
await page.waitForTimeout(200)
await page.getByRole('menuitem', { name: /Modelo de comportamiento y datos/i }).click()
await page.waitForTimeout(800)
const dictInput = page.locator('#estructurado input[placeholder*="Buscar"]')
await dictInput.fill('Reserva')
await page.waitForTimeout(250)
report.dictionaryRows = await page.locator('#estructurado table tbody tr').count()
await dictInput.fill('')

// Scroll rail.
await page.evaluate(() => {
  const el = document.querySelector('.scroll-world')
  if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 500)
})
await page.waitForTimeout(600)
await page.locator('.scroll-rail button').last().click()
await page.waitForTimeout(1600)
report.railActive = await page.locator('.scroll-rail button.is-active').last().getAttribute('aria-label')

// Closing flow.
await page.evaluate(() => {
  const el = document.querySelector('#cierre')
  if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40)
})
await page.waitForTimeout(700)
report.systemHref = await page.locator('#cierre a[href*="popular-vite"]').first().getAttribute('href')
await page.screenshot({ path: `${OUT}/23-closing.png` })
await page.getByRole('button', { name: /Reproducir video/i }).last().click()
await page.waitForTimeout(250)
report.videoEmbed = await page.locator('[role="dialog"] iframe').getAttribute('src')
await page.keyboard.press('Escape')
await page.waitForTimeout(250)

report.brandVisibleScrolled = await page.locator('.nav-brand-text').isVisible()
report.activePillCount = await page.locator('.nav-link.is-active').count()
report.errors = errors

// Mobile flow.
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
const mobileErrors = []
mobile.on('console', (message) => {
  if (message.type() === 'error') mobileErrors.push(`console: ${message.text()}`)
})
mobile.on('pageerror', (error) => mobileErrors.push(`pageerror: ${error.message}`))
await mobile.goto(APP_URL, { waitUntil: 'networkidle' })
await mobile.waitForTimeout(700)
report.mobile = {
  overflow: await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1),
  brandVisible: await mobile.locator('.nav-brand-text').isVisible(),
  badgeRemoved: (await mobile.locator('.nav-badge').count()) === 0,
  navLinksVisible: await mobile.locator('.nav-links').isVisible(),
}
await mobile.screenshot({ path: `${OUT}/24-mobile-top.png` })
await mobile.locator('.nav-toggle').click()
await mobile.waitForTimeout(300)
report.mobile.menuVisible = await mobile.locator('#mobile-menu').isVisible()
await mobile.getByRole('button', { name: /Estructurado/i }).last().click()
await mobile.waitForTimeout(250)
report.mobile.submenuVisible = await mobile.locator('#mobile-menu .nav-mobile-sub').isVisible()
await mobile.screenshot({ path: `${OUT}/25-mobile-menu.png` })
report.mobile.errors = mobileErrors

console.log(JSON.stringify(report, null, 2))
await browser.close()
