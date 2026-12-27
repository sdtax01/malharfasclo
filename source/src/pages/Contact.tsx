import type { ReactNode } from 'react'
import { business, mapEmbed, mapLink, waLink } from '../data/business'
import { PageHero } from '../components/blocks'
import { EnquiryForm } from '../components/EnquiryForm'
import { Reveal } from '../components/ui'

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="border-b border-zari/35 py-4"><dt className="font-display text-xl text-sindoor">{label}</dt><dd className="mt-1 text-lg break-words">{children}</dd></div>
)

export default function Contact() {
  return (
    <>
      <PageHero title="Talk to us" text="Call, message or visit. Tell us which product you have in mind." tint="#1f7a8c" />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <dl>
              <Row label="Phone"><a href={`tel:+${business.whatsapp}`}>{business.phoneDisplay}</a></Row>
              <Row label="Email">{business.email ? <a href={`mailto:${business.email}`}>{business.email}</a> : <span className="text-kajal/60">Email address coming soon</span>}</Row>
              <Row label="Address"><address className="not-italic">{business.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address></Row>
              <Row label="Website"><a href={business.url}>{business.domain}</a></Row>
              {business.socials.length > 0 && <Row label="Follow us">{business.socials.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="mr-4 underline">{s.label}</a>)}</Row>}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp enquiry</a>
              <a className="btn btn-ghost" href={mapLink} target="_blank" rel="noopener noreferrer">Get directions</a>
            </div>
          </Reveal>
          <Reveal delay={150}><EnquiryForm /></Reveal>
        </div>
        <Reveal className="wrap mt-14">
          <iframe title={`Map showing ${business.name}, Manjari Khurd, Pune`} src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[380px] w-full rounded-3xl border border-zari" />
        </Reveal>
      </section>
    </>
  )
}
