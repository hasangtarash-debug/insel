import { useEffect, useRef } from 'react'
// حباب‌ها: از ابتدای شیرجه ظاهر می‌شوند و هرچه عمیق‌تر، پررنگ‌تر
export default function Bubbles({ light }: { light: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!; let id = 0
    const fit = () => { c.width = innerWidth; c.height = innerHeight }; fit(); addEventListener('resize', fit)
    const b = Array.from({ length: light ? 25 : 70 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 2 + Math.random() * 7, s: .3 + Math.random() * .9, p: Math.random() * 6 }))
    const draw = () => { x.clearRect(0, 0, c.width, c.height)
      const a = Math.min(1, Math.max(0, (scrollY - innerHeight * .4) / (innerHeight * .8)))
      x.strokeStyle = 'rgba(255,255,255,.8)'; x.fillStyle = 'rgba(255,255,255,.12)'; x.globalAlpha = a
      if (a > 0) b.forEach(o => { o.y -= o.s; o.p += .02; if (o.y < -10) { o.y = c.height + 10; o.x = Math.random() * c.width }
        x.beginPath(); x.arc(o.x + Math.sin(o.p) * 8, o.y, o.r, 0, 7); x.fill(); x.stroke() })
      id = requestAnimationFrame(draw) }
    draw(); return () => { cancelAnimationFrame(id); removeEventListener('resize', fit) } }, [light])
  return <canvas ref={ref} aria-hidden className="fixed inset-0 z-[1] pointer-events-none" />
}
