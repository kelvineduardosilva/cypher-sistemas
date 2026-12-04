import { mkdir, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { config } from './config.mjs'
import { startEncoder } from './media.mjs'

export async function launch() {
  const executablePath = process.env.BRASA_BROWSER_PATH
  return chromium.launch({
    ...(executablePath ? { executablePath } : { channel: process.platform === 'win32' ? 'msedge' : 'chromium' }),
    args: ['--disable-background-networking'],
  })
}

export async function openCapture(browser, id, mode) {
  const { width, height, stillScale, videoScale, mobile } = config.devices[id]
  const movie = ['video', 'pilot', 'map-tail'].includes(mode)
  const still = mode === 'stills'
  const scale = movie ? videoScale : stillScale
  const context = await browser.newContext({
    viewport: { width, height }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: scale,
    locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', reducedMotion: 'no-preference', colorScheme: 'dark',
  })
  const page = await context.newPage()
  page.setDefaultTimeout(6500)
  const errors = [], external = [], framesChecked = [], scenes = [], chapters = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('requestfailed', request => {
    if (request.url().includes('google.com/maps')) external.push(request.failure()?.errorText)
  })
  const cdp = await context.newCDPSession(page)
  if (scale > 1) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, mobile, deviceScaleFactor: scale })
    if (mobile) await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true })
  }
  const epoch = new Date('2026-12-03T23:00:00-03:00')
  await page.clock.install({ time: epoch })
  await page.clock.pauseAt(new Date(+epoch + 1000))
  await page.goto(config.url, { waitUntil: 'domcontentloaded' })
  await page.locator('.hero-stage').waitFor()
  await page.evaluate(() => document.fonts.ready)
  const proofs = await page.evaluate(() => ({
    fonts: [...document.fonts].filter(font => font.status === 'loaded').map(font => font.family),
    inApp: !!document.querySelector('.hero-stage') && !document.querySelector('vite-error-overlay'),
    dimensions: [innerWidth, innerHeight, devicePixelRatio],
  }))
  if (!proofs.inApp || !proofs.fonts.length) throw new Error('Aplicação ou fontes indisponíveis.')

  const target = join(config.output, mode === 'video' ? 'videos' : '.work', `${config.project}-${id}${mode === 'video' ? '' : '-' + mode}.mp4`)
  let encoder
  if (movie) {
    await mkdir(join(target, '..'), { recursive: true })
    encoder = startEncoder([
      '-f', 'image2pipe', '-framerate', String(config.fps), '-c:v', 'mjpeg', '-i', 'pipe:0', '-an',
      '-vf', 'scale=out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-threads', '4',
      '-preset', 'veryfast', '-crf', String(config.crf), '-pix_fmt', 'yuv420p',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', '-f', 'mp4', target + '.partial',
    ])
  }

  let frames = 0, clockFrames = 0, currentChapter, mapLoaded = false, frameVerified = false
  const step = 1000 / config.fps
  const countFor = seconds => Math.max(1, Math.round(seconds * config.fps * config.pace))
  const advance = async ms => {
    await page.clock.runFor(Math.round(ms))
  }
  const browserFrame = async (format = 'jpeg') => {
    let clip
    if (scale > 1) {
      const { visualViewport } = await cdp.send('Page.getLayoutMetrics')
      clip = { x: visualViewport.pageX, y: visualViewport.pageY, width, height, scale: visualViewport.scale }
    }
    const { data } = await cdp.send('Page.captureScreenshot', {
      format, ...(format === 'jpeg' && { quality: 91 }), clip, captureBeyondViewport: false, optimizeForSpeed: format === 'jpeg',
    })
    const frame = Buffer.from(data, 'base64')
    if (!frameVerified) {
      const actual = await sharp(frame).metadata()
      if (actual.width !== width * scale || actual.height !== height * scale) {
        throw new Error(`Exportação ${id}: ${actual.width}×${actual.height}; esperado ${width * scale}×${height * scale}.`)
      }
      frameVerified = true
    }
    return frame
  }
  async function render() {
    if (!movie) return
    const timeslice = Math.round((clockFrames + 1) * step) - Math.round(clockFrames * step)
    clockFrames++
    await advance(timeslice)
    await page.evaluate(ms => {
      window.portfolioPaintTimes ??= new WeakMap()
      for (const animation of document.getAnimations()) {
        const end = animation.effect?.getComputedTiming().endTime
        if (!Number.isFinite(end) || animation.playState === 'finished') continue
        const previous = window.portfolioPaintTimes.get(animation) ?? -ms
        const target = previous + ms
        if (target >= end) animation.finish()
        else {
          animation.pause()
          animation.currentTime = target
          window.portfolioPaintTimes.set(animation, target)
        }
      }
    }, timeslice)
    await encoder.write(await browserFrame())
    frames++
  }

  async function hold(seconds, motion = false) {
    if (!movie) { await advance(Math.max(250, seconds * 1000)); return }
    const total = countFor(seconds)
    const settling = ['Categorias e campanhas gastronômicas', 'Institucional, localização e encerramento'].includes(currentChapter) ? 25 : 8
    const active = motion ? total : Math.min(total, settling)
    for (let i = 0; i < active; i++) await render()
    if (active !== total) {
      const stillFrame = await browserFrame()
      for (let i = active; i < total; i++) await encoder.write(stillFrame)
      frames += total - active
      await advance((total - active) * step)
    }
  }

  async function scrollTo(top, seconds = .65, selector = '') {
    const before = await page.evaluate(sel => sel ? document.querySelector(sel).scrollTop : scrollY, selector)
    const distance = top - before
    const move = value => page.evaluate(({ sel, value }) => {
      if (sel) document.querySelector(sel)?.scrollTo({ top: value, behavior: 'instant' })
      else {
        window.scrollTo({ top: value, behavior: 'instant' })
        document.dispatchEvent(new Event('scroll'))
      }
    }, { sel: selector, value })
    if (!movie || Math.abs(distance) < 3 || !seconds) { await move(top); await advance(180); return }
    const amount = countFor(seconds)
    for (let i = 1; i <= amount; i++) {
      const eased = (1 - Math.cos(Math.PI * i / amount)) / 2
      await move(before + distance * eased)
      await render()
    }
  }

  async function reveal(locator, fraction = .07, seconds = .65) {
    await locator.waitFor({ state: 'attached' })
    const target = await locator.evaluate((node, fraction) => {
      const rect = node.getBoundingClientRect()
      const container = node.closest('.dialog-content')
      if (container) {
        const bounds = container.getBoundingClientRect()
        return { selector: '.dialog-content', y: container.scrollTop + rect.top - bounds.top - bounds.height * fraction }
      }
      const header = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0
      return { selector: '', y: scrollY + rect.top - header - innerHeight * fraction }
    }, fraction)
    await scrollTo(Math.max(0, target.y), seconds, target.selector)
  }

  async function assets() {
    const images = await page.evaluate(async () => {
      const onscreen = [...document.images].filter(image => {
        const { top, bottom, width } = image.getBoundingClientRect()
        return width > 0 && top < innerHeight && bottom > 0
      })
      return Promise.all(onscreen.map(async image => {
        try { await image.decode(); return null } catch { return image.currentSrc || image.src }
      }))
    })
    const failed = images.filter(Boolean)
    if (failed.length) throw new Error(`Imagem visível não carregou: ${failed.join(' ')}`)
  }

  function chapter(title) {
    currentChapter = title
    chapters.push({ title, frame: frames })
    console.log(`${id} ${mode} — ${title} (${(frames / config.fps).toFixed(1)} s)`)
  }

  async function scene(key, title, { seconds = 1.6, motion = false, visible } = {}) {
    if (visible) await visible.waitFor({ state: 'visible' })
    await assets()
    const relative = still ? `screenshots/${id}/${config.project}-${id}-${key}.png` : undefined
    if (relative) {
      const path = join(config.output, relative)
      await mkdir(join(path, '..'), { recursive: true })
      await page.evaluate(() => {
        for (const animation of document.getAnimations()) {
          if (animation.playState !== 'idle' && Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish()
        }
      })
      await wait(64)
      await writeFile(path, await browserFrame('png'))
    }
    scenes.push({
      key, title, chapter: currentChapter, hash: new URL(page.url()).hash || '#inicio', file: relative,
      ...(movie && { frame: frames }),
    })
    await hold(seconds, motion)
  }

  async function preloadMap() {
    if (process.env.PORTFOLIO_LIVE_MAP !== '1') return
    const before = await page.evaluate(() => scrollY)
    const iframe = page.locator('.location iframe')
    await reveal(iframe, .07, 0)
    await page.clock.resume()
    try {
      await iframe.contentFrame().getByText('Abrir no Maps', { exact: true }).first().waitFor({ timeout: 12000 })
      await wait(900)
      mapLoaded = true
      console.log(`${id}: Google Maps renderizado na captura.`)
    } finally {
      await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 100)))
    }
    await scrollTo(before, 0)
  }

  async function motionProof() {
    const sample = () => page.evaluate(() => ({
      scroll: Number(document.querySelector('.hero-stage').dataset.progress),
      drift: getComputedStyle(document.querySelector('.ingredient-float')).transform,
      burger: getComputedStyle(document.querySelector('.burger-travel')).transform,
    }))
    framesChecked.push(await sample())
    await hold(.43, true)
    framesChecked.push(await sample())
  }

  async function finish() {
    if (movie) { await encoder.finish(); await rename(target + '.partial', target) }
    await mkdir(join(config.output, '.work'), { recursive: true })
    const result = { id, mode, width: width * scale, height: height * scale, frames, framesChecked, chapters, scenes, proofs, errors, external, mapLoaded }
    await writeFile(join(config.output, '.work', `${mode}-${id}.json`), JSON.stringify(result, null, 2))
    await context.close()
    if (errors.length) throw new Error(errors.join('\n'))
    return result
  }

  return { page, mobile, mode, scene, chapter, reveal, scrollTo, hold, advance, assets, finish, motionProof, preloadMap,
    cancel: async () => { encoder?.cancel(); await context.close() } }
}
