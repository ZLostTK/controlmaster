// Verificación de ControlMaster con playwright-core (usa el Chromium ya instalado).
const { chromium } = require('/mnt/Disco/Escritorio/Escuela/Presentaciones/Presentacion/node_modules/playwright-core')

const EXE = '/home/anxercode/.cache/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell'

const BASE = process.env.BASE_URL || 'http://localhost:4173'

;(async () => {
  const browser = await chromium.launch({ executablePath: EXE })
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))

  await page.goto(BASE, { waitUntil: 'networkidle' })

  // 1. Pantalla de inicio
  const h1 = await page.textContent('h1')
  console.log('H1:', h1.trim().replace(/\s+/g, ' '))
  await page.screenshot({ path: 'shots/01-inicio.png' })

  // 2. Poner nombre y comenzar
  await page.fill('.name-input', 'Equipo Prueba')
  await page.click('text=Comenzar')

  // 3. Jugar los 8 casos respondiendo siempre la primera opción,
  //    y anotar si la marcada era la correcta según el resaltado.
  let correct = 0
  let answered = 0
  for (let i = 0; i < 24; i++) {
    await page.waitForSelector('.opt', { timeout: 5000 })
    const pickedText = await page.textContent('.opts .opt')
    await page.locator('.opts .opt').first().click()
    await page.waitForSelector('.feedback', { timeout: 5000 })
    const good = await page.locator('.feedback.good').count()
    if (good) correct++
    answered++
    const fbText = (await page.textContent('.feedback')).replace(/\s+/g, ' ').trim()
    console.log(`Paso ${i + 1}: ${good ? 'OK ' : 'MAL'} | ${fbText.slice(0, 90)}`)
    await page.click('.feedback .btn')
    await page.waitForTimeout(120)
  }

  // 4. Resumen
  await page.waitForSelector('.score-big', { timeout: 5000 })
  const score = await page.textContent('.score-big')
  const level = await page.textContent('.level-chip')
  console.log(`\nRespuestas marcadas: ${answered}, correctas: ${correct}`)
  console.log(`Resumen: ${score.trim()} · ${level.trim()}`)
  const recaps = await page.locator('.recap-item').count()
  const sheets = await page.locator('.sheet-card').count()
  console.log(`Recaps: ${recaps} · Chuleta de principios: ${sheets}`)
  await page.screenshot({ path: 'shots/02-resumen.png', fullPage: true })

  // 5. Reintento: el foco debe aparecer en ámbar (intento 2) en la cabecera
  await page.click('text=Jugar otra vez')
  await page.waitForSelector('.bulb-inline', { timeout: 5000 })
  const bulb = (await page.textContent('.bulb-inline')).replace(/\s+/g, ' ').trim()
  const bulbColor = await page.locator('.bulb-dot').evaluate((el) => getComputedStyle(el).backgroundColor)
  console.log(`\nFoco tras reintentar: "${bulb}" · color ${bulbColor}`)
  await page.screenshot({ path: 'shots/03-reintento.png' })

  // 6. Variedad: jugar otro intento y comparar los títulos de casos
  const titles1 = await page.locator('.case-head h2')
  await page.waitForSelector('.opts', { timeout: 5000 })
  const firstCase1 = await page.textContent('.story')
  await page.click('.feedback .btn').catch(() => {})
  // responde todo el segundo intento rápido
  for (let i = 0; i < 24; i++) {
    await page.waitForSelector('.opt', { timeout: 5000 })
    await page.locator('.opts .opt').first().click()
    await page.waitForSelector('.feedback', { timeout: 5000 })
    await page.click('.feedback .btn')
    await page.waitForTimeout(100)
  }
  await page.waitForSelector('.score-big', { timeout: 5000 })
  const firstCase2 = await page.textContent('.recap-item .co')
  console.log(`Primer caso (intento 2): ${firstCase2.trim()}`)

  if (errors.length) {
    console.log('\nERRORES DE CONSOLA:')
    errors.forEach((e) => console.log(' -', e))
  } else {
    console.log('\nSin errores de consola ✔')
  }
  await browser.close()
})().catch((e) => {
  console.error('FALLO:', e.message)
  process.exit(1)
})
