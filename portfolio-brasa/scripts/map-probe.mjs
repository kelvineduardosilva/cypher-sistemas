import { chromium } from 'playwright-core'
import { config } from './config.mjs'

const browser = await chromium.launch({
  ...(process.env.BRASA_BROWSER_PATH ? { executablePath: process.env.BRASA_BROWSER_PATH } : { channel: process.platform === 'win32' ? 'msedge' : 'chromium' }),
})
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, locale: 'pt-BR' })
  page.on('response', response => {
    if (response.request().resourceType() === 'document' && response.url().includes('google.com/maps')) console.log(response.status(), response.url())
  })
  page.on('requestfailed', request => {
    if (request.url().includes('google.com/maps')) console.log(request.failure()?.errorText, request.url())
  })
  await page.goto(new URL('#localizacao', config.url).href, { waitUntil: 'domcontentloaded' })
  const iframe = page.locator('.location iframe')
  await iframe.scrollIntoViewIfNeeded()
  const maps = iframe.contentFrame()
  try {
    await maps.getByText('Abrir no Maps', { exact: true }).first().waitFor({ timeout: 8500 })
    console.log('Google Maps exibido.')
  } catch {
    console.log('Texto do iframe:', (await maps.locator('body').innerText({ timeout: 2500 }).catch(() => '')).slice(0, 300))
    console.log('Frames:', page.frames().map(frame => frame.url()).join(', '))
    process.exitCode = 1
  }
} finally {
  await browser.close()
}
