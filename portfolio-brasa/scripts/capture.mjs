import { openCapture, launch } from './capture-engine.mjs'
import { journey } from './brasa-journey.mjs'

const [mode = 'inspect', selection = 'both'] = process.argv.slice(2)
if (!['inspect', 'stills', 'pilot', 'video', 'map-tail'].includes(mode)) throw new Error(`Modo inválido: ${mode}`)
if (!['both', 'desktop', 'mobile'].includes(selection)) throw new Error(`Dispositivo inválido: ${selection}`)
const devices = selection === 'both' ? ['desktop', 'mobile'] : [selection]
const browser = await launch()
try {
  for (const device of devices) {
    const capture = await openCapture(browser, device, mode)
    try {
      await journey(capture)
      const report = await capture.finish()
      console.log(`${device}: ${report.scenes.length} estados, ${report.frames} quadros, ${report.width}×${report.height}`)
    } catch (error) {
      console.error(`Falha no modo ${mode} (${device}) em ${capture.page.url()}`)
      console.error((await capture.page.locator('dialog[open]').innerText({ timeout: 300 }).catch(() => '')).slice(0, 1200))
      await capture.cancel().catch(() => {})
      throw error
    }
  }
} finally {
  await browser.close()
}
