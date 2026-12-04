import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { config, ffmpeg } from './config.mjs'
import { runTool } from './media.mjs'

sharp.concurrency(2)
const { output, project, fps, crf } = config
const width = 2160, height = 1120
const viewport = { width, height }
const screens = {
  monitor: { left: 80, top: 90, width: 1536, height: 864, radius: 7 },
  smartphone: { left: 1678, top: 157, width: 390, height: 844, radius: 26 },
}
const canvas = { create: { ...viewport, channels: 4, background: '#00000000' } }
const staticStates = [
  '01-hero', '03-hero-assembled', 'popular', 'campaign-burgers', 'campaign-pizzas', 'beverages', 'campaign-combos',
  'menu', 'search', 'filters', 'product-details', 'product-customization', 'pizza-customization', 'combo-customization',
  'cart', 'cart-coupon', 'checkout-auth', 'login', 'register', 'recovery', 'checkout-identification', 'checkout-delivery',
  'checkout-saved-address', 'payment-pix', 'payment-card', 'checkout-review', 'order-confirmation', 'order-tracking',
  'profile', 'profile-edit', 'addresses', 'address-form', 'order-history', 'order-details', 'favorites', 'security', 'location', 'footer',
]
const loopStates = [
  '01-hero', '03-hero-assembled', 'campaign-burgers', 'beverages', 'menu', 'product-customization', 'pizza-customization',
  'cart', 'checkout-auth', 'login', 'register', 'checkout-identification', 'checkout-saved-address', 'payment-card',
  'checkout-review', 'order-confirmation', 'order-tracking', 'profile', 'profile-edit', 'addresses', 'order-history',
  'order-details', 'favorites', 'location', 'footer',
]
const stills = name => join(output, '.work', `stills-${name}.json`)
const showcaseName = key => `${project}-showcase-${key}.png`
const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)
const rect = (x, y, w, h, r, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const monitor = svg(width, height, `<defs>
    <linearGradient id="metal" x2="0.18" y2="1"><stop stop-color="#53555a"/><stop offset=".26" stop-color="#28292d"/><stop offset=".7" stop-color="#101013"/><stop offset="1" stop-color="#35363b"/></linearGradient>
    <linearGradient id="stand" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#17181b"/><stop offset="1" stop-color="#3e4148"/></linearGradient>
    <filter id="shadow" x="-50%" y="-120%" width="200%" height="340%"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>
  <ellipse cx="846" cy="1056" rx="660" ry="24" opacity=".27" filter="url(#shadow)"/>
  <path d="M787 962h124l14 72H773z" fill="url(#stand)" stroke="#22242a" stroke-width="2"/>
  ${rect(695, 1027, 308, 22, 11, '#34363b')}
  ${rect(695, 1039, 308, 8, 4, '#191a1e')}
  ${rect(62, 72, 1572, 911, 24, 'url(#metal)')}
  ${rect(64, 74, 1568, 907, 22, '#151518')}
  ${rect(71, 81, 1554, 882, 15, '#070708')}
  ${rect(80, 90, 1536, 864, 7, '#0a0a0b')}
  <circle cx="850" cy="973" r="1.6" fill="#777b87"/>
`)
const phone = svg(width, height, `<defs>
    <linearGradient id="edge" x2="1" y2=".55"><stop stop-color="#46484f"/><stop offset=".24" stop-color="#131319"/><stop offset=".8" stop-color="#292a30"/><stop offset="1" stop-color="#696d75"/></linearGradient>
    <filter id="shadow" x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="15"/></filter>
  </defs>
  <ellipse cx="1873" cy="1027" rx="200" ry="21" opacity=".33" filter="url(#shadow)"/>
  ${rect(1664, 142, 418, 875, 40, 'url(#edge)')}
  ${rect(1666, 144, 414, 871, 39, '#111114')}
  ${rect(1672, 151, 402, 856, 33, '#070709')}
  ${rect(1678, 157, 390, 844, 26, '#0a0a0b')}
  ${rect(1661, 304, 4, 58, 2, '#33343a')}
  ${rect(2081, 322, 4, 73, 2, '#373942')}
  ${rect(1862, 148, 24, 2, 1, '#363943')}
`)

async function renderedScreen(filename, screen) {
  const dims = { width: screen.width, height: screen.height }
  const source = await sharp(filename).metadata()
  if (Math.abs(source.width / source.height - screen.width / screen.height) > .001) throw new Error(`Proporção incompatível em ${filename}`)
  const rounded = svg(screen.width, screen.height, rect(0, 0, screen.width, screen.height, screen.radius, '#fff'))
  return sharp(await sharp(filename).resize({ ...dims, fit: 'inside' }).ensureAlpha().toBuffer())
    .composite([{ input: rounded, blend: 'dest-in' }]).png().toBuffer()
}

function ffconcat(file) {
  return `file '${file.split('\\').join('/').replaceAll("'", "'\\''")}'`
}

async function produceStills() {
  const scenes = await Promise.all(['desktop', 'mobile'].map(async device => JSON.parse(await readFile(stills(device), 'utf8')).scenes))
  const templatePath = join(output, 'templates')
  await mkdir(templatePath, { recursive: true })
  await mkdir(join(output, 'mockups'), { recursive: true })
  const assets = await Promise.all([monitor, phone].map(frame => sharp(frame).png().toBuffer()))
  const frame = await sharp(canvas).composite(assets.map(input => ({ input }))).png().toBuffer()
  await Promise.all([
    writeFile(join(templatePath, 'monitor-frame.png'), assets[0]),
    writeFile(join(templatePath, 'smartphone-frame.png'), assets[1]),
    writeFile(join(templatePath, 'showcase-layout.json'), JSON.stringify({ viewport, screens, staticStates, loopStates }, null, 2)),
  ])
  for (const key of staticStates) {
    const files = scenes.map(sequence => sequence.find(scene => scene.key === key)?.file)
    if (files.some(file => !file)) throw new Error(`Estados desktop e mobile ausentes para ${key}`)
    const overlays = []
    for (const [index, screen] of Object.values(screens).entries()) {
      overlays.push({ input: await renderedScreen(join(output, files[index]), screen), left: screen.left, top: screen.top })
    }
    await sharp(frame).composite(overlays).png({ compressionLevel: 7 }).toFile(join(output, 'mockups', showcaseName(key)))
  }
  console.log(`${staticStates.length} composições transparentes em ${width}×${height}.`)
}

async function blends() {
  const transitionFrames = Math.round(.6 * fps)
  const work = join(output, '.work', 'showcase-frames')
  await mkdir(work, { recursive: true })
  const files = loopStates.map(key => join(output, 'mockups', showcaseName(key)))
  const getPixels = file => sharp(file).ensureAlpha().raw().toBuffer()
  let from = await getPixels(files[0])
  const blended = Buffer.from(from)
  const durations = ['ffconcat version 1.0']
  const px = Object.values(screens)
  for (let index = 0; index < files.length; index++) {
    const to = await getPixels(files[(index + 1) % files.length])
    durations.push(ffconcat(files[index]), 'duration 3')
    for (let step = 1; step <= transitionFrames; step++) {
      const t = (1 - Math.cos(Math.PI * step / transitionFrames)) / 2
      for (const box of px) {
        for (let row = box.top; row < box.top + box.height; row++) {
          const start = (row * width + box.left) * 4
          const end = start + box.width * 4
          for (let i = start; i < end; i++) blended[i] = Math.round(from[i] + t * (to[i] - from[i]))
        }
      }
      const path = join(work, `${index}-${step}.png`)
      await sharp(blended, { raw: { width, height, channels: 4 } }).png({ compressionLevel: 1 }).toFile(path)
      durations.push(ffconcat(path), `duration ${(1 / fps).toFixed(9)}`)
    }
    console.log(`Transição ${index + 1}/${files.length}`)
    from = to
  }
  durations.push(ffconcat(files[0]))
  const file = join(work, 'showcase.ffconcat')
  await writeFile(file, durations.join('\n') + '\n')
  return { file, frames: files.length * (3 * fps + transitionFrames) }
}

async function produceAnimation() {
  const { file, frames } = await blends()
  const target = join(output, 'animations')
  await mkdir(target, { recursive: true })
  const input = ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', file]
  const settings = ['-an', '-frames:v', String(frames), '-threads', '4']
  console.log('Codificando MP4 do loop.')
  await runTool(ffmpeg, [
    ...input, '-f', 'lavfi', '-i', `color=c=0x1B1614:s=${width}x${height}:r=${fps}`, ...settings,
    '-filter_complex', `[0:v]fps=${fps},format=rgba[front];[1:v][front]overlay=shortest=1,format=yuv420p`,
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(crf), '-movflags', '+faststart',
    join(target, `${project}-showcase-animated.mp4`),
  ])
  console.log('Codificando WebM com alpha.')
  await runTool(ffmpeg, [
    ...input, ...settings, '-vf', `fps=${fps},format=yuva420p`, '-c:v', 'libvpx-vp9', '-deadline', 'realtime', '-cpu-used', '8',
    '-auto-alt-ref', '0', '-row-mt', '1', '-lag-in-frames', '0', '-b:v', '0', '-crf', '23',
    join(target, `${project}-showcase-animated-transparent.webm`),
  ])
}

const mode = process.argv[2] ?? 'both'
if (mode !== 'animation') await produceStills()
if (mode !== 'stills') await produceAnimation()
