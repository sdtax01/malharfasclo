import { Link } from 'react-router-dom'
import { business, waLink } from '../data/business'
import { categories, teasers, imageNote } from '../data/products'
import { Reveal, Tilt } from './ui'

const tiles = [
  ...categories.map((c) => ({ to: `/products/${c.id}`, name: c.name, img: c.cover, text: c.headline })),
  { to: '/products/coming-soon', name: 'Coming Soon', img: teasers[0], text: 'Something exciting is coming' },
]

/** Category doorways, framed by the arch from the logo. Caps lead. */
export function CategoryArches() {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:gap-7 lg:grid-cols-4">
      {tiles.map((t, i) => (
        <li key={t.to}>
          <Reveal delay={i * 90}>
            <Tilt>
              <Link to={t.to} className="group block text-center">
                <div className="arch-ring"><div className="arch shine aspect-[3/4] bg-white">
                  <img src={t.img} alt={`${t.name} collection`} loading="lazy" width={600} height={800} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div></div>
                <h3 className="mt-4 group-hover:text-sindoor">{t.name}</h3>
                <p className="text-sm sm:text-base text-kajal/75">{t.text}</p>
              </Link>
            </Tilt>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}

export function Teasers() {
  return (
    <ul className="grid gap-6 sm:grid-cols-3">
      {teasers.map((src, i) => (
        <li key={src}>
          <Reveal delay={i * 120}>
            <Tilt>
              <div className="shimmer-border glass relative overflow-hidden rounded-3xl p-3">
                <img src={src} alt="Gift-wrapped teaser for an upcoming collection" loading="lazy" width={800} height={800} className="aspect-square w-full rounded-2xl object-cover" />
                <p className="font-display text-xl text-center pt-3 pb-1">Coming Soon</p>
              </div>
            </Tilt>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}

export function StayConnected() {
  return (
    <section className="section">
      <Reveal className="wrap">
        <div className="relative overflow-hidden rounded-[2rem] bg-maroon text-ivory px-6 py-14 sm:px-14 text-center border border-zari">
          <div className="glow bg-zari/50 h-64 w-64 -left-10 -top-16" aria-hidden />
          <div className="glow bg-sindoor h-72 w-72 -right-10 -bottom-24" aria-hidden />
          <h2 className="relative">Stay connected</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-ivory/85">Message us on WhatsApp to ask about a product or to hear about new collections.</p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <a className="btn btn-gold" target="_blank" rel="noopener noreferrer" href={waLink(`Hello ${business.name}, please keep me updated about new collections.`)}>Message us on WhatsApp</a>
            <Link to="/contact" className="btn btn-ghost !text-ivory !bg-white/10">Contact details</Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export const ImageNote = () => <p className="wrap text-sm text-kajal/65 pb-6">{imageNote}</p>

export function PageHero({ title, text, tint }: { title: string; text: string; tint: string }) {
  return (
    <section className="relative overflow-hidden border-b border-zari/30">
      <div className="glow h-80 w-80 -top-20 right-[5%] opacity-35" style={{ background: tint }} aria-hidden />
      <div className="glow h-72 w-72 -bottom-32 -left-10 bg-zari/35" aria-hidden />
      <div className="wrap relative py-14 sm:py-20">
        <h1 className="rise max-w-[18ch]">{title}</h1>
        <p className="lede mt-4 rise" style={{ animationDelay: '.15s' }}>{text}</p>
      </div>
    </section>
  )
}
