import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const config = {
  url: process.env.PORTFOLIO_URL ?? 'http://127.0.0.1:4173/',
  project: process.env.PORTFOLIO_NAME ?? 'brasa-steak',
  output: resolve(process.env.PORTFOLIO_OUTPUT ?? fileURLToPath(new URL('../', import.meta.url))),
  fps: 30,
  crf: 17,
  pace: Number(process.env.PORTFOLIO_PACE ?? 1),
  devices: {
    desktop: { width: 1920, height: 1080, stillScale: 2, videoScale: 1, mobile: false },
    mobile: { width: 390, height: 844, stillScale: 3, videoScale: 3, mobile: true },
  },
}

export const ffmpeg = process.env.PORTFOLIO_FFMPEG ?? fileURLToPath(new URL('./tools/ffmpeg/package/ffmpeg.exe', import.meta.url))
export const ffprobe = process.env.PORTFOLIO_FFPROBE ?? fileURLToPath(new URL('./tools/ffprobe/package/ffprobe.exe', import.meta.url))
