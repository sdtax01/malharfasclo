import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Product } from '../data/products'
import { waLink } from '../data/business'
import { Link } from 'react-router-dom'
import { Tilt } from './ui'

/** Large product display with colour selector and viewing angles. */
export function ProductShowcase({ product, flip }: { product: Product; flip?: boolean }) {
  const [vi, setVi] = useState(0)
  const [wi, setWi] = useState(0)
  const variant = product.variants[vi]
  const view = variant.views[Math.min(wi, variant.views.length - 1)]
  const many = product.variants.length > 1

  return (
    <article id={product.id} className="grid items-center gap-8 lg:gap-16 lg:grid-cols-2 scroll-mt-28">
      <div className={flip ? 'lg:order-2' : ''}>
        <Tilt>
          <div className="shimmer-border glass rounded-3xl p-3">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-white/50">
              <AnimatePresence initial={false}>
                <motion.img key={view.src} src={view.src} width={960} height={960} loading="lazy"
                  alt={`${product.name}, ${variant.name}, ${view.label} view`}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} />
              </AnimatePresence>
            </div>
          </div>
        </Tilt>
        {variant.views.length > 1 && (
          <div className="mt-3 flex gap-3 justify-center" role="group" aria-label="Viewing angle">
            {variant.views.map((v, i) => (
              <button key={v.src} type="button" onClick={() => setWi(i)} aria-pressed={i === wi}
                className={`cursor-pointer rounded-xl border-2 p-1 text-sm ${i === wi ? 'border-sindoor' : 'border-transparent'}`}>
                <img src={v.src} alt="" width={76} height={76} loading="lazy" className="h-[76px] w-[76px] rounded-lg object-cover" />
                {v.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2>{product.name}</h2>
        <p className="lede mt-3">{product.description}</p>

        {many && (
          <fieldset className="mt-6">
            <legend className="font-semibold mb-2">Colour: <span aria-live="polite">{variant.name}</span></legend>
            <div className="flex flex-wrap gap-3">
              {product.variants.map((v, i) => (
                <label key={v.id} className="cursor-pointer" title={v.name}>
                  <input type="radio" name={`${product.id}-colour`} className="sr-only peer" checked={i === vi} onChange={() => setVi(i)} />
                  <span style={{ background: v.swatch }} className="block h-12 w-12 rounded-full border border-kajal/30 ring-offset-4 ring-offset-ivory transition peer-checked:ring-2 peer-checked:ring-sindoor peer-focus-visible:outline-3 peer-focus-visible:outline-zari hover:scale-110" />
                  <span className="sr-only">{v.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <dl className="mt-6 divide-y divide-zari/35 border-y border-zari/35">
          <div className="flex gap-4 py-3"><dt className="w-36 shrink-0 font-semibold">{many ? 'Colours' : 'Design'}</dt><dd>{product.variants.map((v) => v.name).join(', ')}</dd></div>
          <div className="flex gap-4 py-3"><dt className="w-36 shrink-0 font-semibold">Availability</dt><dd>{product.availability}</dd></div>
          {product.age && <div className="flex gap-4 py-3"><dt className="w-36 shrink-0 font-semibold">Recommended age</dt><dd>{product.age}</dd></div>}
          {product.contents && (
            <div className="flex gap-4 py-3"><dt className="w-36 shrink-0 font-semibold">What’s inside</dt>
              <dd>{product.contents.length ? <ul className="list-disc pl-5">{product.contents.map((c) => <li key={c}>{c}</li>)}</ul> : 'Ask us for the current contents list.'}</dd></div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-primary" target="_blank" rel="noopener noreferrer"
            href={waLink(`Hello, I am interested in the ${product.name} (${variant.name}). Please share price and availability.`)}>Enquire on WhatsApp</a>
          <Link className="btn btn-ghost" to={`/contact?product=${encodeURIComponent(product.name)}`}>Send an enquiry form</Link>
        </div>
      </div>
    </article>
  )
}
