import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import sharp from 'sharp'
import { config, ffmpeg, ffprobe } from './config.mjs'
import { probe, runTool } from './media.mjs'

const { output, project, fps } = config
const report = join(output, 'reports')
const readJSON = async file => JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/, ''))
const getMode = (mode, name) => readJSON(join(output, '.work', `${mode}-${name}.json`))
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const inventory = await readJSON(join(report, 'inventory.json'))
const storefront = ['Hero', 'Categorias gastronômicas', 'Mais pedidos', 'Campanha de hambúrgueres', 'Campanha de pizzas', 'Bebidas',
  'Campanha de porções', 'Campanha de combos', 'Campanha de sobremesas', 'Cardápio', 'Como fazer seu pedido', 'Sobre', 'Localização', 'Rodapé']
const [desktop, mobile, videoDesktop, videoMobile] = await Promise.all([getMode('stills', 'desktop'), getMode('stills', 'mobile'), getMode('video', 'desktop'), getMode('video', 'mobile')])
const mapLoaded = [desktop, mobile, videoDesktop, videoMobile].every(capture => capture.mapLoaded)
const layout = await readJSON(join(output, 'templates', 'showcase-layout.json'))
const timestamp = frame => {
  const seconds = Math.floor(frame / fps)
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}
const mb = bytes => (bytes / 1024 ** 2).toFixed(2).replace('.', ',') + ' MiB'
const mdLink = (name, path) => path ? `[${name}](../${path})` : '—'

const screenshots = []
for (const capture of [desktop, mobile]) {
  for (const scene of capture.scenes) {
    const bytes = await readFile(join(output, scene.file))
    const { width, height, format } = await sharp(bytes).metadata()
    assert.deepEqual([width, height, format], [capture.width, capture.height, 'png'], scene.file)
    screenshots.push({ ...scene, device: capture.id, width, height, size: bytes.length, sha256: hash(bytes) })
  }
}

const mockups = []
for (const key of layout.staticStates) {
  const file = `mockups/${project}-showcase-${key}.png`
  const bytes = await readFile(join(output, file))
  const image = sharp(bytes)
  const { width, height, hasAlpha, format } = await image.metadata()
  assert.deepEqual([width, height, hasAlpha, format], [layout.viewport.width, layout.viewport.height, true, 'png'], file)
  const alpha = await image.extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer()
  assert.equal(alpha[3], 0, file)
  mockups.push({ key, file, width, height, bytes: bytes.length, sha256: hash(bytes) })
}

const videoInputs = [
  [`videos/${project}-desktop.mp4`, videoDesktop.width, videoDesktop.height, videoDesktop.frames, 'h264'],
  [`videos/${project}-mobile.mp4`, videoMobile.width, videoMobile.height, videoMobile.frames, 'h264'],
  [`animations/${project}-showcase-animated.mp4`, layout.viewport.width, layout.viewport.height, layout.loopStates.length * 108, 'h264'],
  [`animations/${project}-showcase-animated-transparent.webm`, layout.viewport.width, layout.viewport.height, layout.loopStates.length * 108, 'vp9'],
]
const videos = []
for (const [file, width, height, expectedFrames, codec] of videoInputs) {
  const full = join(output, file)
  console.log(`Validando ${file}`)
  const { streams, format } = await probe(full)
  const [stream] = streams
  assert.equal(streams.length, 1, file)
  assert.equal(stream.codec_type, 'video', file)
  assert.deepEqual([stream.codec_name, stream.width, stream.height, stream.r_frame_rate], [codec, width, height, `${fps}/1`], file)
  if (codec === 'h264') assert.equal(stream.pix_fmt, 'yuv420p', file)
  const { out } = await runTool(ffprobe, ['-v', 'error', '-select_streams', 'v:0', '-show_packets', '-show_entries', 'packet=pts_time', '-of', 'json', full])
  const frames = JSON.parse(out).packets.map(packet => Number(packet.pts_time)).sort((a, b) => a - b)
  assert.equal(frames.length, expectedFrames, file)
  assert.ok(frames.every((time, index) => Math.abs(time - frames[0] - index / fps) <= .00101), `PTS irregular em ${file}`)
  const check = await runTool(ffmpeg, [
    '-hide_banner', '-v', 'info', '-threads', '4', '-i', full, '-vf', 'blackdetect=d=0.10:pic_th=0.98:pix_th=0.055',
    '-an', '-f', 'null', '-',
  ])
  const black = [...check.err.matchAll(/black_start:[^\r\n]*/g)].map(match => match[0])
  let alpha = false
  if (codec === 'vp9') {
    const alphaFile = join(output, '.work', 'decoded-alpha-proof.png')
    await runTool(ffmpeg, ['-y', '-hide_banner', '-v', 'error', '-c:v', 'libvpx-vp9', '-i', full, '-frames:v', '1', '-vf', 'alphaextract', alphaFile])
    const { data: mask, info } = await sharp(alphaFile).raw().toBuffer({ resolveWithObject: true })
    const screenPixel = (layout.screens.monitor.top * width + layout.screens.monitor.left + 12) * info.channels
    assert.deepEqual([mask[0], mask[screenPixel]], [0, 255])
    alpha = true
  }
  videos.push({ file, codec, width, height, fps, frames: frames.length, seconds: Number(format.duration), bytes: Number(format.size), alpha, audio: false, black })
}

const loop = videos.find(video => video.file.endsWith('showcase-animated.mp4'))
const thumbs = join(output, '.work', 'loop-edge-%d.png')
await runTool(ffmpeg, [
  '-y', '-v', 'error', '-threads', '3', '-i', join(output, loop.file),
  '-vf', `select=eq(n\\,0)+eq(n\\,${loop.frames - 1}),scale=540:-1`, '-an', '-vsync', '0', '-frames:v', '2', thumbs,
])
const [firstLoopFrame, lastLoopFrame] = await Promise.all([1, 2].map(index => sharp(thumbs.replace('%d', String(index))).raw().toBuffer()))
assert.equal(firstLoopFrame.length, lastLoopFrame.length)
const loopEdgeMeanDifference = firstLoopFrame.reduce((sum, value, index) => sum + Math.abs(value - lastLoopFrame[index]), 0) / firstLoopFrame.length
assert.ok(loopEdgeMeanDifference < 3, `Transição de fecho do loop com diferença média ${loopEdgeMeanDifference}`)

const motion = []
for (const video of [videoDesktop, videoMobile]) {
  const targets = ['01-hero', '02-hero-assembly', 'beverages']
  const full = join(output, 'videos', `${project}-${video.id}.mp4`)
  for (const key of targets) {
    const subject = video.scenes.find(scene => scene.key === key)
    assert.ok(subject)
    const start = subject.frame + (key === '01-hero' ? fps : 0)
    const end = start + 24
    const filter = `select=between(n\\,${start}\\,${end}),scale=520:-1`
    const { out } = await runTool(ffmpeg, [
      '-v', 'error', '-threads', '3', '-i', full, '-vf', filter, '-an', '-vsync', '0', '-frames:v', '25', '-f', 'framemd5', '-',
    ])
    const hashes = out.split(/\r?\n/).filter(line => /^0,/.test(line)).map(line => line.split(',').at(-1).trim())
    const distinct = new Set(hashes).size
    assert.ok(distinct >= 20, `Amostragem de movimento insuficiente em ${video.id}/${key}: ${distinct}`)
    motion.push({ device: video.id, key, firstFrame: start, frames: hashes.length, distinct })
  }
}

const filesBefore = await readJSON(join(report, 'production-before.json'))
const projectRoot = resolve(output, '..')
const productionDifferences = []
for (const item of filesBefore) {
  if (hash(await readFile(join(projectRoot, item.path))).toUpperCase() !== item.sha256) productionDifferences.push(item.path)
}
const states = inventory.states.map(state => {
  const d = desktop.scenes.find(scene => scene.key === state.key)
  const m = mobile.scenes.find(scene => scene.key === state.key)
  const vd = videoDesktop.scenes.find(scene => scene.key === state.key)
  const vm = videoMobile.scenes.find(scene => scene.key === state.key)
  const mockup = mockups.find(item => item.key === state.key)
  const loopIndex = layout.loopStates.indexOf(state.key)
  return { ...state, desktopFile: d?.file, mobileFile: m?.file, desktopFrame: vd?.frame, mobileFrame: vm?.frame, mockup: mockup?.file,
    ...(loopIndex >= 0 && { showcaseFrame: Math.round(loopIndex * 3.6 * fps) }),
    observation: state.key === 'location'
      ? mapLoaded ? 'Mapa real carregado nas duas plataformas.' : 'Moldura e localização reais. Conteúdo externo indisponível no contexto de captura.'
      : '',
    covered: !!(d || m) && (!state.video || !!(vd || vm)),
  }
})

const chapters = [videoDesktop, videoMobile].map(video => ({
  device: video.id,
  chapters: video.chapters.map(chapter => ({ ...chapter, time: timestamp(chapter.frame) })),
}))
const chapterLines = chapters.flatMap(({ device, chapters }) => [
  `## ${device === 'desktop' ? 'Desktop' : 'Mobile'}`, '',
  ...chapters.map(item => `- **${item.time}** — ${item.title} · quadro ${item.frame}`), '',
])
await mkdir(report, { recursive: true })
await writeFile(join(report, 'video-chapters.md'), ['# Capítulos dos vídeos', '', ...chapterLines].join('\n'))
await writeFile(join(report, 'coverage-matrix.md'), [
  '# Matriz de cobertura', '',
  'Os tempos apontam para o início do estado demonstrado. Um traço indica que o estado não integra aquele material.',
  '', '| Estado | Desktop PNG | Mobile PNG | Vídeo desktop | Vídeo mobile | Mockup | Loop | Situação |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ...states.map(state => `| ${state.title} | ${mdLink('PNG', state.desktopFile)} | ${mdLink('PNG', state.mobileFile)} | ${state.desktopFrame === undefined ? '—' : timestamp(state.desktopFrame)} | ${state.mobileFrame === undefined ? '—' : timestamp(state.mobileFrame)} | ${mdLink('PNG', state.mockup)} | ${state.showcaseFrame === undefined ? '—' : timestamp(state.showcaseFrame)} | ${state.observation || (state.covered ? 'Registrado' : 'Pendente')} |`),
].join('\n') + '\n')
const size = screenshots.reduce((total, item) => total + item.size, 0) + [...mockups, ...videos].reduce((total, item) => total + item.bytes, 0)
const templates = await Promise.all(['monitor-frame.png', 'smartphone-frame.png', 'showcase-layout.json'].map(async name => ({
  file: `templates/${name}`, bytes: (await stat(join(output, 'templates', name))).size,
})))
await writeFile(join(report, 'capture-manifest.json'), JSON.stringify({
  project, storefront, screenshots, videos, mockups, templates, states, chapters, motion, loopEdgeMeanDifference, productionDifferences,
  totalMediaBytes: size, mapLoaded, externalMapErrors: [...new Set([...desktop.external, ...mobile.external, ...videoDesktop.external, ...videoMobile.external])],
}, null, 2))

await writeFile(join(report, 'validation-report.md'), [
  '# Relatório de produção e validação — Brasa Steak', '',
  'A captura foi realizada no preview de produção pelo Microsoft Edge Chromium e Playwright. O CDP capturou os quadros sem interface externa. O relógio virtual avançou os timers e o requestAnimationFrame da aplicação, enquanto a rolagem guiou os ScrollTriggers. As transições finitas de CSS foram sincronizadas pelo Web Animations API na sessão isolada. Planos estáticos receberam pausas de leitura.',
  '',
  'Skills consultadas: Browser, UI/UX Pro Max, Frontend Atlas, GSAP ScrollTrigger e GSAP Performance. A conexão com o navegador integrado falhou, então a produção usou Playwright com Edge. FFmpeg e FFprobe foram obtidos como ferramentas auxiliares isoladas, sem mudar dependências do site. Sharp gerou as molduras, as composições e as folhas de revisão.',
  '',
  `A inspeção mapeou ${inventory.groups} grupos comerciais e funcionais, ${inventory.states.length} estados e ${inventory.routes.length} fragmentos. Foram produzidos ${desktop.scenes.length} PNGs desktop (${desktop.width} × ${desktop.height}), ${mobile.scenes.length} mobile (${mobile.width} × ${mobile.height}) e ${mockups.length} composições (${layout.viewport.width} × ${layout.viewport.height}). Os materiais finais de mídia ocupam ${mb(size)}.`,
  `A página apresenta ${storefront.length} blocos comerciais e institucionais. A matriz distingue estados de interface, etapas e ações de compra, autenticação e conta.`,
  '',
  '| Arquivo | Resolução | Taxa | Quadros | Duração | Codec | Tamanho |',
  '| --- | --- | --- | --- | --- | --- | --- |',
  ...videos.map(video => `| ${mdLink(video.file.split('/').at(-1), video.file)} | ${video.width} × ${video.height} | ${video.fps} fps | ${video.frames} | ${video.seconds.toFixed(3)} s | ${video.codec.toUpperCase()}${video.alpha ? ' com alpha decodificado' : ''} | ${mb(video.bytes)} |`),
  '',
  `O FFprobe verificou todos os quadros e timestamps de apresentação. Todos os arquivos possuem somente uma faixa de vídeo. Os MP4 usam yuv420p. O WebM teve amostras de alpha 0 no fundo e 255 na área da tela. O FFmpeg decodificou os arquivos integralmente. Intervalos de preto detectados: ${videos.flatMap(video => video.black).length}.`,
  `O loop termina de volta à primeira composição. A diferença média entre primeiro e último quadros reduzidos foi de ${loopEdgeMeanDifference.toFixed(2)} em 255 níveis por canal após a codificação.`,
  '',
  `Amostras consecutivas de movimento decodificadas em cada ponto (quadros distintos por amostra): ${motion.map(item => `${item.device}/${item.key} ${item.distinct}/${item.frames}`).join(', ')}. As pausas de leitura preservam o quadro de repouso, enquanto o Hero, a rolagem e as latas recebem novos quadros durante o movimento.`,
  '',
  'A revisão visual percorreu as imagens estáticas e amostras a cada dois segundos de todos os capítulos. Os dois vídeos principais também foram reproduzidos até o fim no Edge, em velocidade de verificação. As buscas em seis pontos de cada arquivo verificaram a reprodução no navegador.',
  '',
  `Os SHA-256 de ${filesBefore.length} arquivos foram comparados com o estado do projeto anterior à produção. Divergências: ${productionDifferences.length ? productionDifferences.join(', ') : 'nenhuma'}.`,
  '',
  mapLoaded
    ? 'A execução inicial encontrou restrição de rede no Google Maps. As capturas finais foram refeitas em contexto autorizado com o mapa real carregado. O encerramento desktop foi recapturado e incorporado ao vídeo. O vídeo mobile foi recapturado integralmente com viewport de 390 × 844 CSS px, escala 3× e suporte a toque.'
    : 'O conteúdo externo do Google Maps enfrentou restrição de rede na captura. A seção, a chamada, os horários e o rodapé reais estão documentados. A emulação mobile usou viewport de 390 × 844 CSS px e suporte a toque.',
  '',
  'O avanço de tempo no acompanhamento demonstra a mudança de status sem impor toda a espera de produção ao espectador. As ordens e endereços são de demonstração e ficam nos contextos isolados. As senhas são fictícias e aparecem somente mascaradas.',
  '',
  '- [Inventário](system-inventory.md)',
  '- [Matriz de cobertura e tempos](coverage-matrix.md)',
  '- [Capítulos](video-chapters.md)',
  '- [Manifesto técnico](capture-manifest.json)',
  '- [Reprodução integral em navegador](browser-full-playback.json)',
  '- [Checklist](checklist.md)',
  '- [Reutilização e caminhos](../README.md)',
].join('\n') + '\n')
assert.deepEqual(productionDifferences, [])
