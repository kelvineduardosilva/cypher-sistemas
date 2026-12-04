import { mkdir, readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { config, ffmpeg } from './config.mjs'
import { runTool } from './media.mjs'

const { output } = config
const review = join(output, '.work', 'review')
await mkdir(review, { recursive: true })

async function sheet(prefix, items, cell, columns = 4) {
  const count = columns * 4
  for (let start = 0; start < items.length; start += count) {
    const files = items.slice(start, start + count)
    const overlays = []
    for (const [index, file] of files.entries()) {
      const left = (index % columns) * (cell.width + 8) + 4
      const top = Math.floor(index / columns) * (cell.height + 27) + 4
      const input = await sharp(file).flatten({ background: '#292320' }).resize({ ...cell, fit: 'contain', background: '#201c1a' }).png().toBuffer()
      overlays.push({ input, left, top })
      const label = file.replaceAll('\\', '/').split('/').at(-1).replace(/^brasa-steak-(desktop|mobile|showcase)-/, '').replace(/\.png$/, '')
      overlays.push({ left, top: top + cell.height, input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${cell.width}" height="22"><text x="3" y="15" font-size="12" font-family="Arial" fill="#eee">${label}</text></svg>`) })
    }
    await sharp({ create: { width: columns * (cell.width + 8), height: Math.ceil(files.length / columns) * (cell.height + 27), channels: 3, background: '#171412' } })
      .composite(overlays).png().toFile(join(review, `${prefix}-${String(start / count + 1).padStart(2, '0')}.png`))
  }
}

const mode = process.argv[2] ?? 'all'
if (mode !== 'video' && mode !== 'loop') {
  for (const device of ['desktop', 'mobile']) {
    const { scenes } = JSON.parse(await readFile(join(output, '.work', `stills-${device}.json`), 'utf8'))
    await sheet(device, scenes.map(scene => join(output, scene.file)), device === 'desktop' ? { width: 300, height: 169 } : { width: 195, height: 422 })
  }
  const mockups = (await readdir(join(output, 'mockups'))).filter(file => file.endsWith('.png')).map(file => join(output, 'mockups', file))
  await sheet('mockups', mockups, { width: 290, height: 150 })
}

if (mode !== 'stills') {
  const clips = [
    ['videos', `${config.project}-desktop.mp4`, false],
    ['videos', `${config.project}-mobile.mp4`, true],
    ['animations', `${config.project}-showcase-animated.mp4`, false],
  ]
  for (const [folder, filename, vertical] of mode === 'loop' ? clips.slice(-1) : clips) {
    const prefix = filename.replace('.mp4', '')
    const tiles = join(review, prefix)
    await mkdir(tiles, { recursive: true })
    const size = vertical ? '195:-1' : '300:-1'
    await runTool(ffmpeg, [
      '-y', '-hide_banner', '-loglevel', 'error', '-i', join(output, folder, filename), '-vf', `fps=1/2,scale=${size}`,
      join(tiles, 'amostra-%03d.png'),
    ])
    const files = (await readdir(tiles)).filter(name => name.endsWith('.png')).sort().map(name => join(tiles, name))
    await sheet(`video-${prefix}`, files, vertical ? { width: 195, height: 422 } : { width: 300, height: 169 })
  }
}
