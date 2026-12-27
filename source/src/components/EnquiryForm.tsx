import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { business, waLink } from '../data/business'
import { categories } from '../data/products'

const options = [...new Set([...categories.flatMap((c) => c.products.map((p) => p.name)), 'Coming Soon updates', 'Other'])]
const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
const empty = { name: '', mobile: '', email: '', product: '', message: '' }
type Fields = typeof empty

export const validate = (f: Fields) => {
  const e: Partial<Fields> = {}
  if (f.name.trim().length < 2) e.name = 'Enter your full name.'
  const m = f.mobile.replace(/[\s-]/g, '').replace(/^(\+91|91(?=\d{10}$)|0)/, '')
  if (!/^[6-9]\d{9}$/.test(m)) e.mobile = 'Enter a 10-digit Indian mobile number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (!f.product) e.product = 'Choose a product.'
  if (f.message.trim().length < 5) e.message = 'Write a short message (at least 5 characters).'
  return e
}

export function EnquiryForm() {
  const [params] = useSearchParams()
  const [f, setF] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [status, setStatus] = useState<{ kind: 'ok' | 'error'; text: string; link?: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const wanted = params.get('product')
  useEffect(() => { if (wanted && options.includes(wanted)) setF((p) => ({ ...p, product: wanted })) }, [wanted])

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const form = ev.currentTarget
    const found = validate(f)
    setErrors(found); setStatus(null)
    const bad = Object.keys(found)[0]
    if (bad) { (form.elements.namedItem(bad) as HTMLElement).focus(); return }
    const text = `Enquiry for ${business.name}\nName: ${f.name}\nMobile: ${f.mobile}\nEmail: ${f.email}\nProduct: ${f.product}\nMessage: ${f.message}`
    if (!endpoint) {
      const link = waLink(text)
      const w = window.open(link, '_blank')
      if (w) w.opener = null
      setStatus({ kind: 'ok', text: 'One more step: press send in WhatsApp to deliver your enquiry.', link })
      return
    }
    setBusy(true)
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
      if (!r.ok) throw new Error(String(r.status))
      setF(empty); setStatus({ kind: 'ok', text: 'Enquiry sent. We will get back to you.' })
    } catch {
      setStatus({ kind: 'error', text: 'The enquiry was not sent. Send it on WhatsApp instead.', link: waLink(text) })
    } finally { setBusy(false) }
  }

  const props = (k: keyof Fields) => ({
    id: k, name: k, value: f[k], className: 'field', 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined,
    onChange: (e: { target: { value: string } }) => { setF((p) => ({ ...p, [k]: e.target.value })); setErrors((p) => ({ ...p, [k]: undefined })) },
  })
  const row = (k: keyof Fields, label: string, el: React.ReactNode) => (
    <div>
      <label htmlFor={k} className="block font-semibold mb-1">{label}</label>
      {el}
      {errors[k] && <p id={`${k}-error`} className="text-sindoor text-sm font-semibold mt-1">{errors[k]}</p>}
    </div>
  )

  return (
    <form onSubmit={submit} noValidate className="glass rounded-3xl p-5 sm:p-8 space-y-4">
      <h2 className="!text-3xl">Send an enquiry</h2>
      {row('name', 'Full Name', <input {...props('name')} autoComplete="name" />)}
      <div className="grid gap-4 sm:grid-cols-2">
        {row('mobile', 'Mobile Number', <input {...props('mobile')} type="tel" inputMode="tel" autoComplete="tel" />)}
        {row('email', 'Email Address', <input {...props('email')} type="email" autoComplete="email" />)}
      </div>
      {row('product', 'Product Interested In', <select {...props('product')}><option value="">Choose one</option>{options.map((o) => <option key={o}>{o}</option>)}</select>)}
      {row('message', 'Message', <textarea {...props('message')} rows={4} />)}
      <button type="submit" disabled={busy} className="btn btn-primary w-full">{busy ? 'Sending…' : endpoint ? 'Send enquiry' : 'Continue on WhatsApp'}</button>
      <div aria-live="polite">
        {Object.values(errors).some(Boolean) && <p className="text-sindoor font-semibold">Please correct the highlighted fields.</p>}
        {status && (
          <p className={`rounded-xl p-3 font-semibold ${status.kind === 'ok' ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'}`}>
            {status.text} {status.link && <a href={status.link} target="_blank" rel="noopener noreferrer" className="underline">Open WhatsApp</a>}
          </p>
        )}
      </div>
    </form>
  )
}
