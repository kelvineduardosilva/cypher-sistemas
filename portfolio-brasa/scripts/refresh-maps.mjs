import assert from 'node:assert/strict'
import { copyFile, mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { config, ffmpeg } from './config.mjs'
import { probe, runTool } from './media.mjs'

const { output, project, fps } = config
const revised = resolve(process.argv[2] ?? join(output, '.work', 'revised'))
const backup = join(output, '.work', 'first-pass')
const readJSON = async path => JSON.parse(await readFile(path, 'utf8'))
const finalChapter = 'Institucional, localização e encerramento'

for (const device of ['desktop', 'mobile']) {
  const revisedStills = await readJSON(join(revised, '.work', `stills-${device}.json`))
  const recorded = await readJSON(join(output, '.work', `video-${device}.json`))
  const tail = await readJSON(join(revised, '.work', `map-tail-${device}.json`))
  assert.ok(revisedStills.mapLoaded && tail.mapLoaded, `O mapa não foi confirmado em ${device}.`)
  assert.deepEqual([tail.width, tail.height], [recorded.width, recorded.height])
  const chapter = recorded.chapters.find(item => item.title === finalChapter)
  assert.ok(chapter && tail.chapters[0].title === chapter.title)
  const clip = `${project}-${device}.mp4`
  const main = join(output, 'videos', clip)
  const mainBackup = join(backup, clip)
  const tailPath = join(revised, '.work', `${project}-${device}-map-tail.mp4`)
  const merged = join(output, '.work', `revised-${clip}`)
  await mkdir(backup, { recursive: true })
  await copyFile(main, mainBackup)
  await runTool(ffmpeg, [
    '-y', '-hide_banner', '-loglevel', 'error', '-threads', '3', '-i', mainBackup, '-threads', '3', '-i', tailPath,
    '-filter_complex_threads', '2', '-filter_complex',
    `[0:v]trim=end_frame=${chapter.frame},setpts=N/(${fps}*TB)[main];[1:v]setpts=N/(${fps}*TB)[tail];[main][tail]concat=n=2:v=1:a=0`,
    '-c:v', 'libx264', '-threads', '4', '-preset', 'veryfast', '-crf', '15', '-pix_fmt', 'yuv420p', '-r', String(fps), '-an',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', merged,
  ])
  const expected = chapter.frame + tail.frames
  assert.equal(Number((await probe(merged)).streams[0].nb_frames), expected)
  await rename(merged, main)
  for (const shot of revisedStills.scenes) {
    const previous = join(output, shot.file)
    const archived = join(backup, shot.file)
    await mkdir(join(archived, '..'), { recursive: true })
    await copyFile(previous, archived)
    await copyFile(join(revised, shot.file), previous)
  }
  await writeFile(join(output, '.work', `stills-${device}.json`), JSON.stringify(revisedStills, null, 2))
  recorded.frames = expected
  recorded.scenes = [
    ...recorded.scenes.filter(scene => scene.frame < chapter.frame),
    ...tail.scenes.map(scene => ({ ...scene, frame: chapter.frame + scene.frame })),
  ]
  recorded.external = tail.external
  recorded.mapLoaded = true
  await writeFile(join(output, '.work', `video-${device}.json`), JSON.stringify(recorded, null, 2))
  console.log(`${device}: ${revisedStills.scenes.length} PNGs atualizados e encerramento real incorporado. ${expected} quadros.`)
}
