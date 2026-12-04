import assert from 'node:assert/strict'
import sharp from 'sharp'
import { config } from './config.mjs'
import { launch } from './capture-engine.mjs'

const browser = await launch()
try {
  for (const [name, device] of Object.entries(config.devices)) {
    const { width, height, stillScale, mobile } = device
    const context = await browser.newContext({
      viewport: { width, height }, deviceScaleFactor: stillScale, isMobile: mobile, hasTouch: mobile,
    })
    const page = await context.newPage()
    await page.clock.install({ time: new Date('2026-12-03T23:00:00-03:00') })
    await page.clock.pauseAt(new Date('2026-12-03T23:00:01-03:00'))
    await page.goto(config.url, { waitUntil: 'domcontentloaded' })
    await page.locator('.hero-stage').waitFor()
    const target = await context.newCDPSession(page)
    await target.send('Emulation.setDeviceMetricsOverride', { width, height, mobile, deviceScaleFactor: stillScale })
    const { visualViewport } = await target.send('Page.getLayoutMetrics')
    const clip = { x: visualViewport.pageX, y: visualViewport.pageY, width, height, scale: visualViewport.scale }
    const shot = await target.send('Page.captureScreenshot', { format: 'png', clip, captureBeyondViewport: false })
    const png = await sharp(Buffer.from(shot.data, 'base64')).metadata()
    const play = await sharp(await page.screenshot({ scale: 'device' })).metadata()
    console.log(name, JSON.stringify({ DPR: await page.evaluate(() => devicePixelRatio), clip, cdp: [png.width, png.height], playwright: [play.width, play.height] }))
    assert.deepEqual([play.width, play.height], [width * stillScale, height * stillScale])
    await context.close()
  }
} finally {
  await browser.close()
}
