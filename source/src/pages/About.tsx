import { business } from '../data/business'
import { Heading, Reveal } from '../components/ui'
import { PageHero, StayConnected, ImageNote } from '../components/blocks'

/* Draft wording. No history, awards or certifications are claimed. Edit freely. */
const content = {
  about: `${business.name} is a creative lifestyle and products brand based in Manjari Khurd, Pune. Our range brings together cotton caps, painting and DIY creative kits, and Pop White toys.`,
  vision: 'To be a name families think of for comfort, colour and creativity.',
  mission: 'To offer well-presented everyday and creative products, and to make asking about them easy.',
  philosophy: 'Encouraging little minds to explore creativity, imagination and hands-on activities beyond screens.',
  different: [
    ['Wear and create', 'Caps for every day sit beside kits and toys made for colouring.'],
    ['Blank is the beginning', 'A white figure leaves every colour choice to the person holding the brush.'],
    ['A rooted identity', 'Our mark celebrates the pagadi and the name Malhar.'],
  ],
  journey: [
    ['Cotton caps', 'Our primary collection, in Crisp White, Navy Blue and Beige.', '/images/cap-beige-side.webp'],
    ['Painting and DIY kits', 'Creative activities for children, with age guidance confirmed per product.', '/images/kit-angle.webp'],
    ['Pop White toys', 'Plain figures and combinations to colour.', '/images/toys-white.webp'],
    ['What comes next', 'New ideas we are exploring. We will share them when they are confirmed.', '/images/soon-c.webp'],
  ],
}

export default function About() {
  return (
    <>
      <PageHero title="About Malhar Fasclo & Co." text={content.about} tint="#9e0b1f" />

      <section className="section">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {[['Our Vision', content.vision], ['Our Mission', content.mission]].map(([t, d], i) => (
            <Reveal key={t} delay={i * 120}><div className="glass h-full rounded-t-[8rem] rounded-b-2xl px-8 pt-16 pb-10 text-center"><h2>{t}</h2><p className="lede mx-auto mt-4">{d}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="section relative overflow-hidden bg-maroon text-ivory text-center">
        <img src="/images/cut-toy-owl.webp" alt="" aria-hidden loading="lazy" className="float absolute left-[3%] top-8 w-32 hidden md:block" />
        <img src="/images/cut-cap-beige.webp" alt="" aria-hidden loading="lazy" className="float absolute right-[3%] bottom-6 w-48 hidden md:block" style={{ animationDelay: '-3s' }} />
        <Reveal className="wrap"><h2>Our Philosophy</h2><p className="font-display mx-auto mt-6 max-w-3xl text-2xl sm:text-4xl leading-snug text-zari-light">“{content.philosophy}”</p></Reveal>
      </section>

      <section className="section">
        <div className="wrap">
          <Heading title="What makes us different" />
          <div className="grid gap-8 md:grid-cols-3">
            {content.different.map(([t, d], i) => <Reveal key={t} delay={i * 100} className="border-t-2 border-zari pt-4"><h3>{t}</h3><p className="mt-2 text-kajal/75">{d}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="wrap">
          <Heading title="Our product journey" />
          <ol className="space-y-14">
            {content.journey.map(([t, d, src], i) => (
              <li key={t}>
                <Reveal className="grid items-center gap-6 sm:grid-cols-2">
                  <img src={src} alt={t} loading="lazy" width={800} height={600} className={`w-full max-w-md justify-self-center rounded-3xl border border-zari/50 ${i % 2 ? 'sm:order-2' : ''}`} />
                  <div><h3 className="!text-3xl">{t}</h3><p className="lede mt-3">{d}</p></div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <StayConnected />
      <ImageNote />
    </>
  )
}
