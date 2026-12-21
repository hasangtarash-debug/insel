import { useRef, useState } from 'react'
// صدای موج ملایم با Web Audio (بدون فایل صوتی). پیش‌فرض خاموش
export default function Sound() {
  const [on, setOn] = useState(false); const ctx = useRef<AudioContext | null>(null)
  function toggle() {
    if (!ctx.current) { const c = new AudioContext(), n = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = n.getChannelData(0); let l = 0
      for (let i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5 }
      const s = c.createBufferSource(); s.buffer = n; s.loop = true
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700
      const g = c.createGain(); g.gain.value = .25
      const o = c.createOscillator(); o.frequency.value = .12; const og = c.createGain(); og.gain.value = .15; o.connect(og).connect(g.gain) // نوسان موج
      s.connect(f).connect(g).connect(c.destination); s.start(); o.start(); ctx.current = c }
    if (on) ctx.current.suspend(); else ctx.current.resume(); setOn(!on) }
  return <button onClick={toggle} aria-pressed={on} aria-label="صدای موج" className="fixed top-16 end-4 z-30 btn ghost">{on ? '🔊' : '🔇'}</button>
}
