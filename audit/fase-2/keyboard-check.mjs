import { chromium } from 'playwright-core'
import fs from 'node:fs'

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--disable-gpu','--hide-scrollbars'] })
const out = {}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(900)

// Tabs keyboard: focus first, move with ArrowRight.
await page.evaluate(() => document.querySelector('#poo')?.scrollIntoView())
await page.waitForTimeout(500)
const firstTab = page.getByRole('tab', { name: 'Casos de uso', exact: true })
await firstTab.focus()
await page.keyboard.press('ArrowRight')
await page.waitForTimeout(300)
out.tabArrow = await page.evaluate(() => {
  const el = document.activeElement
  const style = el ? getComputedStyle(el) : null
  return {
    id: el?.id,
    text: el?.textContent?.replace(/\s+/g, ' ').trim(),
    outline: style?.outlineStyle,
    outlineWidth: style?.outlineWidth,
  }
})

// Desktop dropdown keyboard.
const structured = page.getByRole('button', { name: 'Análisis y diseño estructurado', exact: true })
await structured.focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(300)
out.dropdownOpen = await page.locator('.nav-dropdown.is-open .nav-menu').count()
await page.keyboard.press('Escape')
await page.waitForTimeout(200)
out.dropdownClosed = (await page.locator('.nav-dropdown.is-open .nav-menu').count()) === 0

// Class modal focus trap and Escape.
await page.getByRole('tab', { name: 'Clases', exact: true }).click()
await page.waitForTimeout(500)
await page.evaluate(() => { const p = document.querySelector('#poo .tab-panel'); if (p) window.scrollTo(0, p.getBoundingClientRect().top + scrollY - 80) })
await page.waitForTimeout(300)
await page.locator('#poo .tab-panel button.card').first().click()
await page.waitForTimeout(400)
out.modalFocus = await page.evaluate(() => ({ label: document.activeElement?.getAttribute('aria-label'), tag: document.activeElement?.tagName }))
await page.keyboard.press('Escape')
await page.waitForTimeout(300)
out.modalClosed = (await page.locator('[role="dialog"]').count()) === 0

// Lightbox focus and Escape.
await page.getByRole('tab', { name: 'Casos de uso', exact: true }).click()
await page.waitForTimeout(500)
await page.evaluate(() => { const p = document.querySelector('#poo .tab-panel'); if (p) window.scrollTo(0, p.getBoundingClientRect().top + scrollY - 80) })
await page.waitForTimeout(300)
await page.locator('#poo .diagram-feature button', { hasText: 'Ver original' }).first().click()
await page.waitForTimeout(400)
out.lightboxFocus = await page.evaluate(() => ({ label: document.activeElement?.getAttribute('aria-label'), tag: document.activeElement?.tagName }))
await page.keyboard.press('Escape')
await page.waitForTimeout(300)
out.lightboxClosed = (await page.locator('.lightbox').count()) === 0
await page.close()

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
await mobile.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
await mobile.waitForTimeout(800)
await mobile.evaluate(() => document.querySelector('#poo')?.scrollIntoView())
await mobile.waitForTimeout(400)
const lastTab = mobile.getByRole('tab', { name: 'Arquitectura', exact: true })
await lastTab.focus()
await mobile.waitForTimeout(300)
out.mobileTabScroll = await mobile.evaluate(() => {
  const tabs = document.querySelector('#poo .tabs')
  const active = document.activeElement
  return { scrollLeft: tabs?.scrollLeft, activeText: active?.textContent?.replace(/\s+/g, ' ').trim(), activeVisible: active ? active.getBoundingClientRect().left >= 0 && active.getBoundingClientRect().right <= innerWidth : false }
})

await mobile.evaluate(() => window.scrollTo(0, 0))
await mobile.waitForTimeout(300)
await mobile.locator('.nav-toggle').focus()
await mobile.keyboard.press('Enter')
await mobile.waitForTimeout(300)
out.mobileMenuOpen = await mobile.locator('#mobile-menu').isVisible()
out.mobileInert = await mobile.evaluate(() => ({ main: document.querySelector('main')?.hasAttribute('inert'), footer: document.querySelector('footer')?.hasAttribute('inert') }))
await mobile.keyboard.press('Escape')
await mobile.waitForTimeout(300)
out.mobileMenuClosed = !(await mobile.locator('#mobile-menu').isVisible())
out.mobileInertAfter = await mobile.evaluate(() => ({ main: document.querySelector('main')?.hasAttribute('inert'), footer: document.querySelector('footer')?.hasAttribute('inert') }))
await mobile.close()

fs.writeFileSync('audit/fase-2/keyboard.json', JSON.stringify(out, null, 2))
console.log(JSON.stringify(out, null, 2))
await browser.close()
