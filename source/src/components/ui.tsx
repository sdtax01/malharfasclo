import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from 'react'

/** Fades content in on scroll. Server HTML stays visible if scripts never run. */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || el.getBoundingClientRect().top < window.innerHeight * 0.92) return
    setHidden(true)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setHidden(false); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${hidden ? 'is-hidden' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

/** Pointer-following 3D tilt (mouse only). */
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget, r = el.getBoundingClientRect()
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`)
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 9}deg`)
  }
  const reset = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }
  return <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={reset}>{children}</div>
}

/** Small canvas of drifting gold motes. Stops when off screen. */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext('2d')
    if (!ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0, h = 0, raf = 0, visible = true
    const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight }
    size()
    const dots = Array.from({ length: innerWidth < 700 ? 22 : 48 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2 + 0.6, s: Math.random() * 0.0005 + 0.0002 }))
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = 'rgba(196,145,46,.55)'
      for (const d of dots) {
        d.y = (d.y - d.s + 1) % 1
        ctx.beginPath(); ctx.arc(d.x * w + Math.sin(d.y * 12) * 8, d.y * h, d.r, 0, 7); ctx.fill()
      }
      if (visible) raf = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) draw() })
    io.observe(c)
    addEventListener('resize', size)
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full pointer-events-none" />
}

export function Heading({ title, children, center }: { title: string; children?: ReactNode; center?: boolean }) {
  return (
    <Reveal className={`mb-10 ${center ? 'text-center flex flex-col items-center' : ''}`}>
      <h2>{title}</h2>
      {children && <p className="lede mt-3">{children}</p>}
    </Reveal>
  )
}
