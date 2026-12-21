import { useEffect, useRef } from 'react'
// cursor تعاملی: نقطه + حلقه؛ روی لینک و دکمه بزرگ می‌شود. روی لمسی و کاهش حرکت غیرفعال است
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null)
  const on = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => { if (!on) return
    let x = 0, y = 0, rx = 0, ry = 0, id = 0
    const mv = (e: MouseEvent) => { x = e.clientX; y = e.clientY; dot.current!.style.transform = `translate(${x}px,${y}px)`
      ring.current!.dataset.big = (e.target as HTMLElement).closest('a,button,summary') ? '1' : '0' }
    const loop = () => { rx += (x - rx) * .15; ry += (y - ry) * .15; ring.current!.style.transform = `translate(${rx}px,${ry}px)`; id = requestAnimationFrame(loop) }
    addEventListener('mousemove', mv); loop(); return () => { removeEventListener('mousemove', mv); cancelAnimationFrame(id) } }, [])
  if (!on) return null
  return <><div ref={dot} aria-hidden className="fixed top-0 left-0 z-[60] pointer-events-none"><div className="w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#f27ba8]" /></div>
    <div ref={ring} aria-hidden className="fixed top-0 left-0 z-[60] pointer-events-none"><div className="ring-c w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border-2 border-[#E9B949] transition-transform" /></div></>
}
