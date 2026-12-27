import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { business } from '../data/business'
import { getCategory, palette } from '../data/products'
import { Heading, Particles, Reveal, Tilt } from '../components/ui'
import { CategoryArches, ImageNote, StayConnected, Teasers } from '../components/blocks'
import { ProductShowcase } from '../components/ProductShowcase'

const floaters = [
  { src: '/images/cut-cap-navy.webp', cls: 'left-[-3%] top-[6%] w-[24%] lg:w-[17%]', delay: '0s', depth: 0.12 },
  { src: '/images/cut-toy-elephant.webp', cls: 'right-[-2%] top-[10%] w-[21%] lg:w-[14%]', delay: '-2s', depth: 0.2 },
  { src: '/images/cut-cap-beige.webp', cls: 'right-[1%] bottom-[2%] w-[24%] lg:w-[16%]', delay: '-4s', depth: 0.07 },
  { src: '/images/cut-toy-owl.webp', cls: 'left-[1%] bottom-[3%] w-[18%] lg:w-[12%]', delay: '-5s', depth: 0.16 },
]

function Hero() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const on = () => scrollY < 1200 && ref.current?.style.setProperty('--y', `${scrollY}px`)
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="glow h-[28rem] w-[28rem] -top-24 -left-24 bg-sindoor/20" aria-hidden />
      <div className="glow h-[30rem] w-[30rem] top-1/4 -right-32 bg-zari/35" aria-hidden />
      <Particles />
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {floaters.map((f) => (
          <div key={f.src} className={`absolute ${f.cls}`} style={{ transform: `translateY(calc(var(--y, 0px) * -${f.depth}))` }}>
            <img src={f.src} alt="" className="float w-full drop-shadow-2xl" style={{ animationDelay: f.delay }} />
          </div>
        ))}
      </div>
      <div className="wrap relative py-8 sm:py-14">
        <div className="glass mx-auto max-w-3xl rounded-t-[999px] rounded-b-[2rem] px-5 sm:px-12 pt-12 pb-10 text-center">
          <img src="/logo-800.webp" alt={`${business.name} logo`} width={320} height={320} fetchPriority="high" className="rise mx-auto w-[min(320px,70%)] rounded-full" />
          <h1 className="rise mt-5 !text-[clamp(1.9rem,4.4vw,3.2rem)]" style={{ animationDelay: '.15s' }}>
            <span className="shimmer-text">Creativity, Comfort &amp; Colours</span> — All in One Place.
          </h1>
          <p className="lede mx-auto mt-4 rise" style={{ animationDelay: '.3s' }}>
            {business.name} brings together cotton caps, painting and DIY kits for children, and white toys waiting for colour.
          </p>
          <div className="rise mt-7 flex flex-wrap justify-center gap-3" style={{ animationDelay: '.45s' }}>
            <Link to="/products" className="btn btn-primary">Explore Our Products</Link>
            <Link to="/about" className="btn btn-ghost">Discover Our Brand</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

const reasons = [
  ['Three kinds of joy', 'Something to wear, something to make and something to paint, from one brand.'],
  ['See the colour first', 'Switch colours and angles on screen before you ask.'],
  ['Talk to us directly', 'One tap opens WhatsApp with your chosen product already written in.'],
  ['Find us in Pune', 'Based at Manjari Khurd, with the map and number on our contact page.'],
]

export default function Home() {
  const kits = getCategory('diy-kits'), toys = getCategory('pop-white-toys')
  return (
    <>
      <Hero />

      <section className="section">
        <div className="wrap">
          <Heading center title="Choose your collection" />
          <CategoryArches />
        </div>
      </section>

      <section className="section bg-maroon text-ivory">
        <div className="wrap grid gap-10 md:grid-cols-[.8fr_1.2fr] items-center">
          <Reveal><img src="/logo-800.webp" alt="" loading="lazy" width={420} height={420} className="mx-auto w-[min(380px,85%)] rounded-full border-4 border-zari" /></Reveal>
          <Reveal delay={150}>
            <h2>Our brand story</h2>
            <p className="mt-4 text-lg text-ivory/85 max-w-[56ch]">The pagadi, the moustache and the name Malhar in Devanagari give our mark a proud Marathi character. The products carry a simple idea alongside it: comfort you can wear, and colour you can create yourself.</p>
            <Link to="/about" className="btn btn-gold mt-7">Read about us</Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Heading title="Why choose us" />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {reasons.map(([t, d], i) => (
              <li key={t} className="border-t-2 border-zari pt-4"><Reveal delay={i * 80}><h3>{t}</h3><p className="mt-1 text-kajal/75">{d}</p></Reveal></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pt-0">
        <div className="wrap">
          <Heading title="Featured product">Our primary collection. Try all three colours.</Heading>
          <ProductShowcase product={getCategory('cotton-caps').products[0]} />
        </div>
      </section>

      <section className="section bg-gradient-to-b from-transparent via-zari/15 to-transparent">
        <div className="wrap">
          <Heading center title="Something exciting is coming">We are exploring new ideas and collections. Stay tuned.</Heading>
          <Teasers />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Heading title={kits.headline}>{kits.intro}</Heading>
          <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
            {[{ c: kits, src: kits.cover }, { c: toys, src: toys.cover }].map(({ c, src }) => (
              <Reveal key={c.id}>
                <Tilt>
                  <Link to={`/products/${c.id}`} className="shine block overflow-hidden rounded-3xl border border-zari/50 bg-white">
                    <img src={src} alt={c.name} loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full object-cover" />
                    <p className="p-4 font-display text-xl">{c.name}</p>
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex gap-3" aria-hidden>{palette.map((p) => <span key={p} className="h-6 w-6 sm:h-9 sm:w-9 rounded-full" style={{ background: p }} />)}</div>
        </div>
      </section>

      <StayConnected />
      <ImageNote />
    </>
  )
}
