import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { config } from './config.mjs'
import { launch } from './capture-engine.mjs'

const full = process.argv.includes('--full')
const main = process.argv.includes('--main')
const mobile = process.argv.includes('--mobile')
const videos = [
  `videos/${config.project}-desktop.mp4`,
  `videos/${config.project}-mobile.mp4`,
  `animations/${config.project}-showcase-animated.mp4`,
  `animations/${config.project}-showcase-animated-transparent.webm`,
].slice(mobile ? 1 : 0, main || mobile ? 2 : 4)
const browser = await launch()
const report = join(config.output, 'reports', full ? 'browser-full-playback.json' : 'browser-playback.json')
const previous = mobile ? JSON.parse(await readFile(report, 'utf8').catch(() => '[]')) : []
const evidence = previous.filter(entry => !videos.includes(entry.file))
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } })
  const page = await context.newPage()
  for (const file of videos) {
    await page.goto(pathToFileURL(join(config.output, file)).href, { waitUntil: 'domcontentloaded' })
    const playback = await page.locator('video').evaluate(async (video, full) => {
      video.muted = true
      await video.play()
      video.pause()
      const checkpoints = []
      for (const part of [0.04, .22, .4, .58, .76, .94]) {
        const time = video.duration * part
        await new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(Error('Seek expirado')), 5000)
          video.addEventListener('seeked', () => { clearTimeout(timer); resolve() }, { once: true })
          video.currentTime = time
        })
        checkpoints.push({ target: time, currentTime: video.currentTime, readyState: video.readyState })
      }
      let fullPlayback
      if (full) {
        video.currentTime = 0
        video.playbackRate = 3
        const end = new Promise((resolve, reject) => {
          const timeout = setTimeout(() => reject(Error('Reprodução integral expirou')), 200000)
          video.addEventListener('error', () => { clearTimeout(timeout); reject(Error('Erro na reprodução integral')) }, { once: true })
          video.addEventListener('ended', () => { clearTimeout(timeout); resolve() }, { once: true })
        })
        await video.play()
        await end
        const quality = video.getVideoPlaybackQuality()
        fullPlayback = { reached: video.currentTime, rate: video.playbackRate, totalVideoFrames: quality.totalVideoFrames, droppedVideoFrames: quality.droppedVideoFrames }
      }
      return { duration: video.duration, width: video.videoWidth, height: video.videoHeight, checkpoints, fullPlayback }
    }, full)
    assert.ok(playback.duration > 2 && playback.width > 300, file)
    assert.ok(playback.checkpoints.every(check => check.readyState >= 2 && Math.abs(check.currentTime - check.target) < .075), file)
    if (full) assert.ok(Math.abs(playback.fullPlayback.reached - playback.duration) <= .075, file)
    evidence.push({ file, ...playback })
    console.log(`Edge: reprodução e seis pontos de busca aprovados em ${file}`)
  }
} finally {
  await browser.close()
}
await mkdir(join(config.output, 'reports'), { recursive: true })
await writeFile(report, JSON.stringify(evidence, null, 2))
