import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = '/home/javier/ProyectoFinalDiseño'
const BASE = process.env.APP_URL || 'http://127.0.0.1:5173/'
const stamp = new Date()
  .toISOString()
  .replace(/[-:]/g, '')
  .replace(/\..+/, '')
  .replace('T', '-')
const RUN = process.env.RUN_ID || stamp
const OUT = path.join(ROOT, 'audit', 'screenshots', RUN)
const DATA = path.join(ROOT, 'audit', 'data')
fs.mkdirSync(OUT, { recursive: true })
fs.mkdirSync(DATA, { recursive: true })

const AXE = fs.readFileSync(
  path.join(ROOT, 'node_modules', 'axe-core', 'axe.min.js'),
  'utf8',
)

const captures = []
const a11y = []
const widthErrors = {}
const widths = [1440, 1024, 768, 390]

const labelFor = {
  home: 'Página inicial',
  intro: 'Parte I · Introducción',
  theory: 'Marco teórico',
  'structured-ambiental': 'Parte II · Modelo ambiental',
  'structured-comportamiento': 'Parte II · Modelo de comportamiento y datos',
  'structured-dfd-grid': 'Parte II · DFD Nivel 1 y 2',
  'structured-dictionary': 'Parte II · Diccionario de datos',
  'oop-section-tabs': 'Parte III · Pestañas del modelo OO',
  'oop-casos': 'Parte III · Casos de uso',
  'oop-clases': 'Parte III · Clases',
  'oop-secuencia': 'Parte III · Secuencia',
  'oop-estados': 'Parte III · Estados',
  'oop-actividades': 'Parte III · Actividades',
  'oop-arquitectura': 'Parte III · Arquitectura',
  closing: 'Cierre',
  footer: 'Footer',
  'parte-i-modal': 'Parte I · Modal completo',
  'parte-i-tables': 'Parte I · Tablas del documento',
  'parte-ii-modal': 'Parte II · Modal completo',
  'parte-iii-modal': 'Parte III · Modal completo',
  'parte-iii-tables': 'Parte III · Tablas de requisitos',
  'structured-lightbox': 'Parte II · Visor de diagrama',
  'diagram-detail': 'Parte II · Detalle de diagrama',
  'oop-class-detail': 'Parte III · Detalle de clase',
  'oop-lightbox': 'Parte III · Visor de diagrama',
  'nav-structured': 'Navegación · Menú estructurado',
  'nav-oop': 'Navegación · Menú OO',
  'mobile-menu': 'Navegación móvil',
  'mobile-menu-structured': 'Navegación móvil · Submenú estructurado',
}

const categoryFor = (name) => {
  if (name.startsWith('oop')) return 'Parte III · OO'
  if (name.startsWith('structured') || name.startsWith('diagram')) return 'Parte II · Estructurado'
  if (name.startsWith('parte-i') || name === 'intro') return 'Parte I'
  if (name.startsWith('parte-ii')) return 'Parte II · Estructurado'
  if (name.startsWith('parte-iii')) return 'Parte III · OO'
  if (name.startsWith('nav') || name.startsWith('mobile-menu')) return 'Navegación'
  if (name === 'closing' || name === 'footer') return 'Cierre'
  return 'General'
}

async function axeScan(page, label, width) {
  try {
    const result = await page.evaluate(async () => {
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
          targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')),
        })),
        passes: r.passes.length,
        incomplete: r.incomplete.length,
      }
    })
    a11y.push({ width, label, ...result })
  } catch (error) {
    a11y.push({ width, label, error: String(error) })
  }
}

async function runWidth(browser, width) {
  const height = width === 390 ? 844 : width === 768 ? 1024 : 900
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
  })
  const errors = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`)
  })
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  await page.addScriptTag({ content: AXE })

  const scrollTo = async (y) => {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(900)
  }

  const scrollToSection = async (id, offset = 80) => {
    await page.evaluate(
      ({ id, offset }) => {
        const el = document.getElementById(id)
        if (!el) return
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - offset)
      },
      { id, offset },
    )
    await page.waitForTimeout(1000)
  }

  const scrollToTabs = async (selector, offset = 120) => {
    await page.evaluate(
      ({ selector, offset }) => {
        const el = document.querySelector(selector)
        if (!el) return
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - offset)
      },
      { selector, offset },
    )
    await page.waitForTimeout(900)
  }

  const capture = async (name, extra = {}) => {
    await page.mouse.move(0, 0)
    const file = `${width}-${name}.jpg`
    await page.screenshot({
      path: path.join(OUT, file),
      type: 'jpeg',
      quality: 76,
      animations: 'disabled',
      caret: 'hide',
    })
    const metrics = await page.evaluate(() => {
      const doc = document.documentElement
      const vw = window.innerWidth
      const offenders = Array.from(document.querySelectorAll('body *'))
        .filter((el) => {
          const style = getComputedStyle(el)
          if (style.position === 'fixed' || style.position === 'sticky') return false
          if (el.closest('.marquee, .scroll-world, .scroll-rail, .nav-preview, .lightbox, .dialog, .prose')) return false
          const r = el.getBoundingClientRect()
          if (r.width === 0 || r.height === 0) return false
          return r.right > vw + 1 || r.left < -1
        })
        .slice(0, 6)
        .map((el) => ({
          tag: el.tagName,
          cls: el.className?.toString().slice(0, 70) ?? '',
          left: Math.round(el.getBoundingClientRect().left),
          right: Math.round(el.getBoundingClientRect().right),
          text: (el.textContent || '').trim().slice(0, 50),
        }))
      const headings = Array.from(
        document.querySelectorAll('main h1, main h2, main h3'),
      )
        .filter((el) => el.getBoundingClientRect().height > 0)
        .slice(0, 8)
        .map((el) => ({
          tag: el.tagName,
          text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90),
          size: getComputedStyle(el).fontSize,
        }))
      return {
        docScrollWidth: doc.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        innerWidth: vw,
        overflow: doc.scrollWidth > vw + 1,
        scrollY: Math.round(window.scrollY),
        headings,
        navLinks: Array.from(
          document.querySelectorAll('.nav-links .nav-link'),
        ).filter((el) => el.getBoundingClientRect().height > 0).length,
        toggleVisible: (() => {
          const el = document.querySelector('.nav-toggle')
          return el ? getComputedStyle(el).display !== 'none' : false
        })(),
        brokenImages: Array.from(document.images).filter(
          (img) => img.complete && img.naturalWidth === 0,
        ).length,
        offenders,
      }
    })
    captures.push({
      id: `${width}-${name}`,
      width,
      name,
      file,
      run: RUN,
      category: categoryFor(name),
      title: extra.title || labelFor[name] || name,
      description: extra.description || '',
      observations: extra.observations || [],
      problems: extra.problems || [],
      metrics,
    })
  }

  const closeDialog = async () => {
    await page.keyboard.press('Escape')
    await page.waitForTimeout(500)
    if (await page.locator('[role="dialog"]').count()) {
      const close = page.locator('[role="dialog"] button[aria-label="Cerrar"]').first()
      if (await close.count()) {
        await close.click()
        await page.waitForTimeout(400)
      }
    }
  }

  const openButton = async (name) => {
    const button = page.getByRole('button', { name, exact: true }).first()
    await button.scrollIntoViewIfNeeded()
    await page.waitForTimeout(200)
    await button.click()
    await page.waitForTimeout(800)
  }

  // ---------------------------------------------------------------------
  // General / Part I
  // ---------------------------------------------------------------------
  await scrollTo(0)
  await capture('home', {
    description: 'Portada editorial, navegación principal y datos del proyecto.',
  })
  await axeScan(page, 'home', width)

  await scrollToSection('introduccion')
  await capture('intro', {
    description: 'Sección 02: contexto, problemas, objetivos y acceso a la Parte I.',
  })

  await openButton('Leer Parte I completa')
  await capture('parte-i-modal', {
    description: 'Modal con el texto completo de la Parte I; cabecera y portada.',
  })
  if (width === 1440 || width === 390) {
    const dialog = page.locator('[role="dialog"]').first()
    const table = dialog.getByText('Tabla 1', { exact: true }).first()
    if (await table.count()) {
      await table.scrollIntoViewIfNeeded()
      await page.waitForTimeout(500)
    }
    await capture('parte-i-tables', {
      description: 'Tablas del documento de la Parte I dentro del modal.',
    })
  }
  await closeDialog()

  await scrollToSection('marco-teorico')
  await capture('theory', {
    description: 'Sección 03: módulos, metodologías, stack y arquitectura lógica.',
  })

  // ---------------------------------------------------------------------
  // Part II / structured
  // ---------------------------------------------------------------------
  await scrollToTabs('#estructurado .tabs')
  await page.getByRole('tab', { name: 'Modelo ambiental (contexto)', exact: true }).click()
  await page.waitForTimeout(800)
  await capture('structured-ambiental', {
    description: 'Pestaña «Modelo ambiental (contexto)»: propósito, acontecimientos y contexto.',
  })

  await page.getByRole('tab', { name: 'Modelo de comportamiento y datos', exact: true }).click()
  await page.waitForTimeout(900)
  await capture('structured-comportamiento', {
    description: 'Pestaña «Modelo de comportamiento y datos»: DFD Nivel 0 y resumen.',
  })

  if (width === 1440 || width === 390) {
    const dfd = page.locator('#estructurado h3', { hasText: 'DFD Nivel 1' }).first()
    if (await dfd.count()) {
      await dfd.scrollIntoViewIfNeeded()
      await page.waitForTimeout(600)
    }
    await capture('structured-dfd-grid', {
      description: 'Tarjetas de DFD Nivel 1 y Nivel 2 con sus badges de proceso.',
    })

    const dict = page
      .locator('#estructurado h3', { hasText: 'Modelo entidad-relación y diccionario de datos' })
      .first()
    if (await dict.count()) {
      await dict.scrollIntoViewIfNeeded()
      await page.waitForTimeout(600)
    }
    await capture('structured-dictionary', {
      description: 'Modelo entidad-relación reconstruido y diccionario de datos.',
    })

    const before = page.locator('#estructurado .diagram-card button', { hasText: 'Detalle' }).first()
    if (await before.count()) {
      await before.click()
      await page.waitForTimeout(600)
      await capture('diagram-detail', {
        description: 'Modal de detalle de un diagrama estructurado.',
      })
      await closeDialog()
    }

    const original = page.locator('#estructurado .diagram-card button', { hasText: 'Ver original' }).first()
    if (await original.count()) {
      await original.click()
      await page.waitForTimeout(700)
      await capture('structured-lightbox', {
        description: 'Visor con zoom de un diagrama estructurado original.',
      })
      await page.keyboard.press('Escape')
      await page.waitForTimeout(500)
    }
  }

  const partII = page.getByRole('button', { name: 'Leer Parte II', exact: true }).first()
  await partII.scrollIntoViewIfNeeded()
  await partII.click()
  await page.waitForTimeout(700)
  await capture('parte-ii-modal', {
    description: 'Modal con el texto completo de la Parte II.',
  })
  await closeDialog()

  // ---------------------------------------------------------------------
  // Part III / OOP
  // ---------------------------------------------------------------------
  await scrollToTabs('#poo .tabs')
  await capture('oop-section-tabs', {
    description: 'Pestañas del modelo OO con prefijos 3.3, 3.4, 3.5 y 3.6.',
  })
  await axeScan(page, 'oop', width)

  const oopTabs = [
    ['Casos de uso', 'oop-casos'],
    ['Clases', 'oop-clases'],
    ['Secuencia', 'oop-secuencia'],
    ['Estados', 'oop-estados'],
    ['Actividades', 'oop-actividades'],
    ['Arquitectura', 'oop-arquitectura'],
  ]

  for (const [tab, name] of oopTabs) {
    await page.getByRole('tab', { name: tab, exact: true }).click()
    await page.waitForTimeout(800)
    await page.evaluate(() => {
      const panel = document.querySelector('#poo .tab-panel')
      if (panel) {
        window.scrollTo(
          0,
          panel.getBoundingClientRect().top + window.scrollY - 80,
        )
      }
    })
    await page.waitForTimeout(700)
    await capture(name, {
      description: `Pestaña «${tab}» con su encabezado académico y contenido principal.`,
    })
  }

  if (width === 1440 || width === 390) {
    await page.getByRole('tab', { name: 'Clases', exact: true }).click()
    await page.waitForTimeout(700)
    await page.evaluate(() => {
      const panel = document.querySelector('#poo .tab-panel')
      if (panel) window.scrollTo(0, panel.getBoundingClientRect().top + window.scrollY - 80)
    })
    await page.waitForTimeout(400)
    const classCard = page.locator('#poo .tab-panel button.card').first()
    if (await classCard.count()) {
      await classCard.click()
      await page.waitForTimeout(600)
      await capture('oop-class-detail', {
        description: 'Modal de una clase inspeccionable: atributos, métodos y relaciones.',
      })
      await closeDialog()
    }
  }

  const partIII = page.getByRole('button', { name: 'Leer Parte III', exact: true }).first()
  if (await partIII.count()) {
    await partIII.scrollIntoViewIfNeeded()
    await partIII.click()
    await page.waitForTimeout(800)
    await capture('parte-iii-modal', {
      description: 'Modal con el texto completo de la Parte III.',
    })
    if (width === 1440 || width === 390) {
      const dialog = page.locator('[role="dialog"]').first()
      const req = dialog.getByText('3.2.2 Requisitos funcionales', { exact: true }).first()
      if (await req.count()) {
        await req.scrollIntoViewIfNeeded()
        await page.waitForTimeout(500)
      }
      await capture('parte-iii-tables', {
        description: 'Tablas de requisitos funcionales y no funcionales dentro del modal.',
      })
    }
    await closeDialog()
  }

  if (width === 1440 || width === 390) {
    await page.getByRole('tab', { name: 'Casos de uso', exact: true }).click()
    await page.waitForTimeout(700)
    await page.evaluate(() => {
      const panel = document.querySelector('#poo .tab-panel')
      if (panel) window.scrollTo(0, panel.getBoundingClientRect().top + window.scrollY - 80)
    })
    await page.waitForTimeout(400)
    const original = page.locator('#poo .diagram-feature button', { hasText: 'Ver original' }).first()
    if (await original.count()) {
      await original.click()
      await page.waitForTimeout(700)
      await capture('oop-lightbox', {
        description: 'Visor con zoom de un diagrama UML original.',
      })
      await page.keyboard.press('Escape')
      await page.waitForTimeout(500)
    }
  }

  // ---------------------------------------------------------------------
  // Closing / footer
  // ---------------------------------------------------------------------
  await scrollToSection('cierre')
  await capture('closing', {
    description: 'Sección 06: video de presentación, sistema en vivo y roles.',
  })

  await scrollTo(await page.evaluate(() => document.body.scrollHeight))
  await capture('footer', {
    description: 'Footer, fuentes, créditos y enlaces del proyecto.',
  })

  // ---------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------
  if (width === 1440) {
    await scrollTo(0)
    const dropdowns = page.locator('.nav-dropdown')
    await dropdowns.nth(0).locator('.nav-link').click()
    await page.waitForTimeout(500)
    await capture('nav-structured', {
      description: 'Menú desplegable de Análisis y diseño estructurado.',
    })
    await page.mouse.click(8, 400)
    await page.waitForTimeout(300)
    await dropdowns.nth(1).locator('.nav-link').click()
    await page.waitForTimeout(500)
    await capture('nav-oop', {
      description: 'Menú desplegable de Modelo orientado a objetos.',
    })
    await page.mouse.click(8, 400)
    await page.waitForTimeout(300)
  } else {
    await page.locator('.nav-toggle').click()
    await page.waitForTimeout(500)
    await capture('mobile-menu', {
      description: 'Menú móvil abierto con enlaces y grupos de navegación.',
    })
    const structured = page
      .locator('#mobile-menu .nav-mobile-link', { hasText: 'Análisis y diseño estructurado' })
      .first()
    if (await structured.count()) {
      await structured.click()
      await page.waitForTimeout(400)
      await capture('mobile-menu-structured', {
        description: 'Menú móvil con el submenú estructurado desplegado.',
      })
    }
  }

  widthErrors[width] = errors
  await page.close()
}

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})

for (const width of widths) {
  console.log(`Capturando ${width}px...`)
  await runWidth(browser, width)
}

await browser.close()

const summary = {
  run: RUN,
  baseUrl: BASE,
  generatedAt: new Date().toISOString(),
  screenshotsDir: `screenshots/${RUN}`,
  widths,
  captures,
  a11y,
  consoleErrors: widthErrors,
}

fs.writeFileSync(
  path.join(DATA, 'captures.json'),
  JSON.stringify(summary, null, 2),
  'utf8',
)

console.log(`Capturas: ${captures.length}`)
console.log(`Directorio: ${OUT}`)
console.log(`Datos: ${path.join(DATA, 'captures.json')}`)
