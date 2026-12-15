// A simple, soft page-flip sound for the Relic Diaries book, made with the Web Audio API
// (no sound files): a short swish of filtered noise that rises and fades as the page moves.
// Browsers only allow sound after the visitor has clicked, tapped or pressed a key, so the audio
// is started from those events (primeSound) and every sound is skipped until then.

const STORAGE_KEY = 'relic-diaries-sound'

let ctx = null
let master = null
let noise = null
let unlocked = false
let enabled = (() => {
  try { return localStorage.getItem(STORAGE_KEY) !== 'off' } catch { return true }
})()

export const soundOn = () => enabled

export function setSoundOn(on) {
  enabled = on
  try { localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off') } catch { /* private mode */ }
  if (!on && ctx?.state === 'running') ctx.suspend()
}

function audio() {
  if (ctx) return ctx
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  ctx = new AC()
  master = ctx.createGain()
  master.gain.value = 1
  master.connect(ctx.destination)
  // One second of soft noise, reused by every flip
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const d = noise.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  return ctx
}

/** Call from a click, tap or key press: starts (or wakes) the audio so later sounds can play. */
export function primeSound() {
  if (!enabled) return
  const c = audio()
  if (!c) return
  if (c.state !== 'running') c.resume()
  if (!unlocked) {
    // Older iOS Safari only lets sound out after something has played inside a user gesture
    const s = c.createBufferSource()
    s.buffer = c.createBuffer(1, 1, c.sampleRate)
    s.connect(c.destination)
    s.start()
    unlocked = true
  }
}

/** Quiet the audio while the page is not in use. */
export function restSound() {
  if (ctx?.state === 'running') ctx.suspend()
}

const ready = () => {
  if (!enabled || !ctx) return false
  if (ctx.state === 'suspended') ctx.resume()
  return true
}

/**
 * One soft "fwip".
 * when – start time; length – seconds; volume – peak level; pitch – 1 for paper, lower is heavier
 */
function swish(when, length, volume, pitch) {
  const src = ctx.createBufferSource()
  src.buffer = noise

  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.Q.value = 0.9
  band.frequency.setValueAtTime(900 * pitch, when)
  band.frequency.exponentialRampToValueAtTime(2200 * pitch, when + length * 0.35)
  band.frequency.exponentialRampToValueAtTime(1000 * pitch, when + length)

  const soften = ctx.createBiquadFilter()
  soften.type = 'lowpass'
  soften.frequency.value = 4500

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, when)
  gain.gain.exponentialRampToValueAtTime(volume, when + length * 0.3)
  gain.gain.exponentialRampToValueAtTime(0.0001, when + length)

  src.connect(band).connect(soften).connect(gain).connect(master)
  src.start(when, Math.random() * 0.4, length + 0.05)
}

/**
 * A page turning over the spine.
 * delay – seconds until the page starts to move; dur – seconds it takes
 * riffle – one of several pages flicked through at once (shorter and quieter)
 * cover – the heavier cover (a little lower)
 */
export function playTurn({ delay = 0, dur = 0.9, riffle = false, cover = false }) {
  if (!ready()) return
  // Heard while the page is moving fastest, around the first half of the turn
  const length = riffle ? 0.18 : Math.min(0.42, dur * 0.5)
  const when = ctx.currentTime + 0.01 + delay + (riffle ? 0 : dur * 0.08)
  swish(when, length, riffle ? 0.08 : cover ? 0.26 : 0.22, cover ? 0.75 : 1)
}

/** A lighter swish for sliding between pages in one-page view and in the reader. */
export function playSlide() {
  if (!ready()) return
  swish(ctx.currentTime + 0.01, 0.28, 0.1, 1.1)
}
