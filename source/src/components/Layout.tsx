import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import { business, waLink } from '../data/business'
import { categories } from '../data/products'
import { seo, productSchema } from '../data/seo'

const productLinks = [...categories.map((c) => ({ to: `/products/${c.id}`, label: c.name })), { to: '/products/coming-soon', label: 'Coming Soon' }]
const links = [{ to: '/', label: 'Home' }, { to: '/about', label: 'About' }, { to: '/products', label: 'Products' }, { to: '/contact', label: 'Contact' }]

const Brand = () => (
  <Link to="/" className="flex items-center gap-3" aria-label={`${business.name} home`}>
    <img src="/logo-160.webp" alt={`${business.name} logo`} width={60} height={60} className="h-[60px] w-[60px] rounded-full" />
    <span className="font-display text-lg leading-tight hidden sm:block">Malhar Fasclo <span className="whitespace-nowrap">&amp; Co.</span></span>
  </Link>
)

function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const dropRef = useRef<HTMLLIElement>(null)
  useEffect(() => { setOpen(false); setDrop(false) }, [pathname])
  useEffect(() => {
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !dropRef.current?.contains(e.target as Node)) setDrop(false)
      if (e instanceof KeyboardEvent && e.key === 'Escape') setOpen(false)
    }
    addEventListener('keydown', close); addEventListener('pointerdown', close)
    return () => { removeEventListener('keydown', close); removeEventListener('pointerdown', close) }
  }, [])
  const active = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

  return (
    <header className="sticky top-0 z-50">
      <nav aria-label="Main" className="glass !rounded-none !border-x-0 !border-t-0">
        <div className="wrap flex items-center justify-between py-2">
          <Brand />
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.to} ref={l.to === '/products' ? dropRef : undefined} className="relative flex items-center"
                onMouseEnter={() => l.to === '/products' && setDrop(true)} onMouseLeave={() => l.to === '/products' && setDrop(false)}>
                <NavLink to={l.to} end={l.to === '/'} className="shine relative rounded-full px-4 py-2 font-semibold">
                  {l.label}
                  {active(l.to) && <motion.span layoutId="nav-dot" className="absolute left-4 right-4 bottom-0 h-[3px] rounded bg-sindoor" />}
                </NavLink>
                {l.to === '/products' && (
                  <>
                    <button type="button" aria-expanded={drop} aria-controls="product-menu" aria-label="Show product categories" onClick={() => setDrop((v) => !v)} className="-ml-3 mr-1 h-9 w-7 cursor-pointer">▾</button>
                    {drop && (
                      <div id="product-menu" className="absolute right-0 top-full pt-2 w-60">
                        <ul className="rounded-2xl border border-zari/50 bg-ivory p-2 shadow-xl rise" style={{ animationDuration: '.25s' }}>
                          {productLinks.map((p) => <li key={p.to}><NavLink to={p.to} className={({ isActive }) => `shine block rounded-lg px-3 py-2 hover:bg-zari/15 ${isActive ? 'text-sindoor font-bold' : ''}`}>{p.label}</NavLink></li>)}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden lg:inline-flex">WhatsApp us</a>
          <button type="button" className="md:hidden btn btn-ghost !px-4" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>{open ? 'Close' : 'Menu'}</button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="md:hidden absolute inset-x-0 top-full h-[calc(100dvh-100%)] max-h-[calc(100dvh-76px)] overflow-y-auto bg-ivory border-b border-zari shadow-2xl">
          <ul className="wrap py-4 rise" style={{ animationDuration: '.3s' }}>
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} onClick={() => setOpen(false)} className={`block py-3 font-display text-2xl ${active(l.to) ? 'text-sindoor' : ''}`}>{l.label}</NavLink>
                {l.to === '/products' && <ul className="border-l-2 border-zari pl-4 mb-2">{productLinks.map((p) => <li key={p.to}><NavLink to={p.to} onClick={() => setOpen(false)} className={({ isActive }) => `block py-2.5 ${isActive ? 'text-sindoor font-bold' : ''}`}>{p.label}</NavLink></li>)}</ul>}
              </li>
            ))}
            <li className="pt-3"><a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">WhatsApp us</a></li>
          </ul>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-maroon text-ivory border-t-4 border-zari">
      <div className="wrap py-14 grid gap-10 md:grid-cols-[1.3fr_1fr_1.3fr]">
        <div>
          <img src="/logo-400.webp" alt={`${business.name} logo`} width={190} height={190} loading="lazy" className="w-[190px] rounded-2xl" />
          <p className="mt-4 text-ivory/80">Creativity, comfort and colours, all in one place.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="!text-xl mb-3 text-zari-light">Explore</h2>
          <ul className="space-y-1">
            {[...links, ...productLinks].map((l) => <li key={l.to}><Link to={l.to} className="inline-block py-0.5 hover:text-zari-light">{l.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="!text-xl mb-3 text-zari-light">Reach us</h2>
          <p><a href={`tel:+${business.whatsapp}`} className="hover:text-zari-light">{business.phoneDisplay}</a></p>
          {business.email && <p><a href={`mailto:${business.email}`}>{business.email}</a></p>}
          <address className="not-italic mt-2 text-ivory/80">{business.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <p className="mt-2"><a href={business.url} className="hover:text-zari-light">{business.domain}</a></p>
          {business.socials.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="mr-4 underline">{s.label}</a>)}
        </div>
      </div>
      <p className="wrap border-t border-ivory/20 py-5 text-sm text-ivory/70">© {new Date().getFullYear()} {business.name}</p>
    </footer>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const first = useRef(path)
  const navigated = useRef(false)
  if (path !== first.current) navigated.current = true

  useEffect(() => {
    const m = seo[path] ?? { title: `Page not found | ${business.name}`, description: seo['/'].description }
    document.title = m.title
    const set = (sel: string, attr: string, v: string) => document.querySelector(sel)?.setAttribute(attr, v)
    set('meta[name="description"]', 'content', m.description)
    set('meta[property="og:title"]', 'content', m.title)
    set('meta[property="og:description"]', 'content', m.description)
    const url = business.url + (path === '/' ? '/' : `${path}/`)
    set('meta[property="og:url"]', 'content', url)
    set('link[rel="canonical"]', 'href', url)
    set('meta[property="og:image"]', 'content', business.url + (m.image ?? '/og-image.jpg'))
    document.getElementById('ld-products')?.remove()
    const ld = productSchema(path)
    if (ld) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'; s.id = 'ld-products'; s.textContent = JSON.stringify(ld)
      document.head.appendChild(s)
    }
    if (navigated.current) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [path])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] btn btn-gold">Skip to content</a>
      <Navbar />
      {navigated.current && <div key={path} className="sweep" aria-hidden />}
      <motion.main id="main" tabIndex={-1} key={path} className="outline-none" initial={navigated.current ? { opacity: 0, y: 14 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        {children}
      </motion.main>
      <Footer />
    </MotionConfig>
  )
}
