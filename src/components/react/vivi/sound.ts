// Tiny synthesized 8-bit sounds (Web Audio). No files, no network.
// The AudioContext is only created from a user gesture (unlock()); before that, nothing plays.
export type Sfx = 'chirp' | 'bling' | 'zap' | 'boop' | 'snore'

let ctx: AudioContext | null = null
let master: GainNode | null = null
let enabled = true
const MASTER = 0.08

export const setSoundEnabled = (v: boolean) => {
  enabled = v
}
export const soundReady = () => !!ctx

// Call from a click handler.
export function unlock() {
  if (typeof window === 'undefined') return
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AC) return
      ctx = new AC()
      master = ctx.createGain()
      master.gain.value = MASTER
      master.connect(ctx.destination)
    }
    if (ctx.state === 'suspended') void ctx.resume()
  } catch {
    ctx = null
  }
}

function tone(type: OscillatorType, f0: number, f1: number, t0: number, dur: number, vol = 1) {
  if (!ctx || !master) return
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.setValueAtTime(f0, t0)
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  o.connect(g).connect(master)
  o.start(t0)
  o.stop(t0 + dur + 0.02)
}

function noise(t0: number, dur: number, vol = 0.6) {
  if (!ctx || !master) return
  const n = Math.max(1, Math.floor(ctx.sampleRate * dur))
  const buf = ctx.createBuffer(1, n, ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n)
  const s = ctx.createBufferSource()
  const g = ctx.createGain()
  s.buffer = buf
  g.gain.value = vol
  s.connect(g).connect(master)
  s.start(t0)
}

export function play(name: Sfx) {
  if (!enabled || !ctx || !master || ctx.state !== 'running') return
  const t = ctx.currentTime
  switch (name) {
    case 'chirp':
      tone('square', 700, 1300, t, 0.07, 0.7)
      tone('square', 1100, 1700, t + 0.08, 0.07, 0.6)
      break
    case 'bling':
      ;[880, 1175, 1568].forEach((f, i) => tone('square', f, f, t + i * 0.06, 0.09, 0.5))
      tone('triangle', 2093, 2093, t + 0.18, 0.18, 0.5)
      break
    case 'zap':
      noise(t, 0.12, 0.5)
      tone('square', 1800, 120, t, 0.18, 0.6)
      tone('sawtooth', 900, 60, t + 0.05, 0.14, 0.3)
      break
    case 'boop':
      tone('triangle', 520, 440, t, 0.07, 0.25)
      break
    case 'snore':
      tone('triangle', 220, 110, t, 0.5, 0.5)
      break
  }
}
