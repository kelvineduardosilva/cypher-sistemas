import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { ffmpeg, ffprobe } from './config.mjs'

export function startEncoder(args) {
  const child = spawn(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { windowsHide: true, stdio: ['pipe', 'ignore', 'pipe'] })
  let messages = ''
  child.stderr.on('data', chunk => { messages += chunk })
  child.stdin.on('error', () => { /* report the process error through done */ })
  const done = once(child, 'close').then(([code]) => {
    if (code) throw new Error(`FFmpeg (${code})\n${messages}`)
  })
  done.catch(() => {})
  return {
    write: async frame => {
      if (child.stdin.destroyed) { await done; throw new Error('O encoder fechou o canal de frames.') }
      if (!child.stdin.write(frame)) await Promise.race([once(child.stdin, 'drain'), done])
    },
    finish: () => { child.stdin.end(); return done },
    cancel: () => child.kill(),
  }
}

export function runTool(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
    let out = '', err = ''
    child.stdout.on('data', chunk => { out += chunk })
    child.stderr.on('data', chunk => { err += chunk })
    child.once('error', reject)
    child.once('close', code => code ? reject(new Error(err)) : resolve({ out, err }))
  })
}

export const probe = async file => JSON.parse((await runTool(ffprobe, ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file])).out)
