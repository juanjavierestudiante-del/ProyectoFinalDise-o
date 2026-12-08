import { chromium } from 'playwright-core'
import fs from 'node:fs'

const OUT = '/tmp/opencode/screens'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})

const errors = []
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
})

page.on('console', (message) => {
  if (message.type() === 'error') errors.push(`console: ${message.text()}`)
})
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

const APP_URL = process.env.APP_URL ?? 'http://127.0.0.1:5173/'
await page.goto(APP_URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)

const report = {}
report.title = await page.title()
report.sections = await page.locator('#caratula, #introduccion, #marco-teorico, #estructurado, #poo, #cierre').count()
report.heroTitle = (await page.locator('#caratula h1').innerText()).replace(/\s+/g, ' ')
report.scrollWorldHeight = await page.locator('.scroll-world').evaluate((el) => el.offsetHeight)
report.scrollScenes = await page.locator('.scroll-scene').count()
report.overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
report.navLinks = await page.locator('.nav-links .nav-link').count()

await page.screenshot({ path: `${OUT}/01-home.png` })

await page.getByRole('button', { name: /Introducción/i }).first().click()
await page.waitForTimeout(1000)
await page.screenshot({ path: `${OUT}/01b-intro.png` })

await page.getByRole('button', { name: 'Leer Parte I completa', exact: true }).click()
await page.waitForTimeout(600)
report.part1Tables = await page.locator('[role="dialog"] table').count()
await page.keyboard.press('Escape')
await page.waitForTimeout(300)

await page.getByRole('button', { name: /Marco Teórico/i }).first().click()
await page.waitForTimeout(1000)
await page.screenshot({ path: `${OUT}/01c-theory.png` })

await page.getByRole('button', { name: /Estructurado/i }).first().click()
await page.getByRole('menuitem', { name: /Modelo de comportamiento y datos/i }).click()
const structuredTab = page.getByRole('tab', { name: 'Modelo de comportamiento y datos' })
await structuredTab.waitFor({ state: 'visible' })
if ((await structuredTab.getAttribute('aria-selected')) !== 'true') {
  await structuredTab.click()
}
await page.waitForTimeout(800)
report.structuredTab = await structuredTab.getAttribute('aria-selected')
report.dfdCards = await page.locator('#estructurado .diagram-card').count()
const dictInput = page.locator('#estructurado input[placeholder*="Buscar"]')
await dictInput.waitFor({ state: 'visible' })
await dictInput.fill('Reserva')
await page.waitForTimeout(300)
report.dictRows = await page.locator('#estructurado table tbody tr').count()
await dictInput.fill('')
await page.screenshot({ path: `${OUT}/02-estructurado.png` })

const firstOriginal = page.locator('#estructurado .diagram-card button', { hasText: 'Ver original' }).first()
await firstOriginal.click()
await page.waitForTimeout(400)
report.lightboxCounter = await page.locator('.lightbox-header p').innerText()
report.lightboxVisible = await page.locator('.lightbox').isVisible()
await page.screenshot({ path: `${OUT}/03-lightbox.png` })
await page.keyboard.press('Escape')
await page.waitForTimeout(300)
report.lightboxClosed = (await page.locator('.lightbox').count()) === 0

await page.getByRole('button', { name: /Orientado a objetos/i }).first().click()
await page.getByRole('menuitem', { name: /Clases/i }).click()
await page.waitForTimeout(1200)
report.oopTab = await page
  .getByRole('tab', { name: 'Clases' })
  .getAttribute('aria-selected')
report.classCards = await page.locator('#poo .card button, #poo button.card').count()
await page.locator('#poo .diagram-feature button', { hasText: 'Ver original' }).first().click()
await page.waitForTimeout(300)
report.oopLightbox = await page.locator('.lightbox-header p').innerText()
await page.keyboard.press('Escape')
await page.waitForTimeout(300)
await page.screenshot({ path: `${OUT}/04-poo.png` })

await page.getByRole('button', { name: 'Leer Parte III', exact: true }).click()
await page.waitForTimeout(600)
report.part3Tables = await page.locator('[role="dialog"] table').count()
await page.keyboard.press('Escape')
await page.waitForTimeout(300)

await page.evaluate(() => {
  const el = document.querySelector('.scroll-world')
  if (el) {
    const max = el.offsetHeight - window.innerHeight
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + max * 0.3)
  }
})
await page.waitForTimeout(900)
report.activeSceneTransition = await page.locator('.scroll-rail button.is-active').count()
await page.screenshot({ path: `${OUT}/05-scroll-world-transition.png` })

await page.evaluate(() => {
  const el = document.querySelector('.scroll-world')
  if (el) {
    const max = el.offsetHeight - window.innerHeight
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + max * 0.5)
  }
})
await page.waitForTimeout(900)
report.activeScene = await page.locator('.scroll-rail button.is-active').count()
await page.screenshot({ path: `${OUT}/05b-scroll-world-scene.png` })

const beforeRail = await page.evaluate(() => window.scrollY)
await page.locator('.scroll-rail button').last().click()
await page.waitForTimeout(1700)
const afterRail = await page.evaluate(() => window.scrollY)
report.railScrollDelta = Math.round(afterRail - beforeRail)
report.railActive = await page.locator('.scroll-rail button.is-active').last().getAttribute('aria-label')

await page.evaluate(() => {
  const el = document.querySelector('#cierre')
  if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 40)
})
await page.waitForTimeout(900)
report.systemHref = await page.locator('#cierre a[href*="popular-vite"]').first().getAttribute('href')
await page.screenshot({ path: `${OUT}/06-cierre.png` })
await page.getByRole('button', { name: /Reproducir video/i }).last().click()
await page.waitForTimeout(300)
report.videoDialog = {
  title: await page.locator('[role="dialog"] h2').innerText(),
  iframe: await page.locator('[role="dialog"] iframe').getAttribute('src'),
}
await page.screenshot({ path: `${OUT}/06b-video-dialog.png` })
await page.keyboard.press('Escape')
await page.waitForTimeout(300)

report.consoleErrors = errors

const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
})
const mobileErrors = []
mobile.on('console', (message) => {
  if (message.type() === 'error') mobileErrors.push(`console: ${message.text()}`)
})
mobile.on('pageerror', (error) => mobileErrors.push(`pageerror: ${error.message}`))
await mobile.goto(APP_URL, { waitUntil: 'networkidle' })
await mobile.waitForTimeout(900)
report.mobileOverflow = await mobile.evaluate(
  () => document.documentElement.scrollWidth > window.innerWidth + 1,
)
await mobile.screenshot({ path: `${OUT}/07-mobile.png` })
await mobile.locator('.nav-toggle').click()
await mobile.waitForTimeout(300)
report.mobileMenuVisible = await mobile.locator('#mobile-menu').isVisible()
await mobile.getByRole('button', { name: /Estructurado/i }).last().click()
await mobile.waitForTimeout(300)
report.mobileSubmenu = await mobile.locator('#mobile-menu .nav-mobile-sub').isVisible()
await mobile.screenshot({ path: `${OUT}/08-mobile-menu.png` })
report.mobileErrors = mobileErrors

console.log(JSON.stringify(report, null, 2))
await browser.close()
