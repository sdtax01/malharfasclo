import { Link } from 'react-router-dom'
import { getCategory, palette, type CategoryId } from '../data/products'
import { CategoryArches, ImageNote, PageHero, StayConnected, Teasers } from '../components/blocks'
import { ProductShowcase } from '../components/ProductShowcase'
import { Heading, Particles, Reveal } from '../components/ui'

export function ProductsHub() {
  return (
    <>
      <PageHero title="Our products" text="Four collections, each with its own colour and character." tint="#c4912e" />
      <section className="section"><div className="wrap"><CategoryArches /></div></section>
      <StayConnected />
      <ImageNote />
    </>
  )
}

export function CategoryPage({ id }: { id: CategoryId }) {
  const c = getCategory(id)
  const kids = id !== 'cotton-caps'
  return (
    <>
      <PageHero title={c.headline} text={c.intro} tint={c.accent} />
      {kids && (
        <div className="wrap flex flex-wrap gap-3 pt-8" aria-hidden>
          {palette.map((p, i) => <span key={p} className="float h-8 w-8 rounded-full" style={{ background: p, animationDelay: `${-i}s` }} />)}
        </div>
      )}
      <section className="section">
        <div className="wrap space-y-24">
          {c.products.map((p, i) => <Reveal key={p.id}><ProductShowcase product={p} flip={i % 2 === 1} /></Reveal>)}
        </div>
      </section>
      <p className="wrap pb-4"><Link to="/products" className="btn btn-ghost">See all collections</Link></p>
      <StayConnected />
      <ImageNote />
    </>
  )
}

export function ComingSoon() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden bg-maroon text-ivory py-20 text-center">
        <Particles />
        <div className="glow h-96 w-96 left-1/2 -ml-48 -top-40 bg-zari/45" aria-hidden />
        <div className="wrap relative">
          <h1 className="rise">Something Exciting Is Coming!</h1>
          <p className="rise mx-auto mt-4 max-w-2xl text-lg text-ivory/85" style={{ animationDelay: '.15s' }}>We are continuously exploring new ideas, creative products and exciting collections. Stay tuned for what's next!</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap"><Heading center title="Under wraps">Details will appear here once each product is confirmed.</Heading><Teasers /></div>
      </section>
      <StayConnected />
    </div>
  )
}
