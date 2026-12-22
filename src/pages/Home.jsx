import * as Icons from 'lucide-react'
import { MapPin, Phone, MessageCircle, Mail, Plus } from 'lucide-react'
import { useState } from 'react'
import { business } from '../data/config'
import { trust, faqs } from '../data/content'
import { locations, locationGallery } from '../data/locations'
import { reviews } from '../data/reviews'
import { wa, tel, mail } from '../utilities/links'
import Section from '../components/Section'
import Services from '../components/Services'
import Professionals from '../components/Professionals'
import Products from '../components/Products'
import Cart from '../components/Cart'
import Slot from '../components/Slot'

const icons = { BadgeIndianRupee: Icons.BadgeIndianRupee, MessageCircle: Icons.MessageCircle, MapPin: Icons.MapPin, ShieldCheck: Icons.ShieldCheck }
const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function Home({ cart }) {
  const [open, setOpen] = useState(0)
  return (
    <main id="main">
      <section id="home" className="hero">
        <div className="hero-art" aria-hidden="true"><i /><i /><i /></div>
        <div className="wrap">
          <p className="label rise" style={{ '--d': '0s' }}>Kolkata Spa · Near ITC Royal Bengal</p>
          <h1>
            <span className="rise" style={{ '--d': '.12s' }}>A premium spa &amp;</span>{' '}
            <span className="rise" style={{ '--d': '.24s' }}>massage experience</span>{' '}
            <span className="rise gold-text" style={{ '--d': '.36s' }}><em>in Kolkata</em></span>
          </h1>
          <p className="sub rise" style={{ '--d': '.5s' }}>Refined spa and massage in Kolkata, near ITC Royal Bengal, Science City, EM Bypass and selected neighbouring areas.</p>
          <div className="row rise" style={{ '--d': '.62s' }}>
            <a className="btn gold" href="#services">Explore services</a>
            <a className="btn line" href={wa()} {...ext}><MessageCircle size={18} />Contact on WhatsApp</a>
          </div>
        </div>
      </section>

      <Section id="about" tone="light" label="About" title="Wellness, considered">
        <div className="about reveal">
          <p className="lead">Looking for spa massage in Kolkata should be simple and comfortable. We set out our services and prices plainly, so you know where you stand before you write to us.</p>
          <div>
            <p>Ask a question on WhatsApp, call, or send an email, whichever suits you. Tell us what you are looking for and we will take it from there.</p>
            <p>Alongside our services, we offer a small selection of products. We serve eight areas of Kolkata, and your comfort and questions are welcome at every step.</p>
          </div>
        </div>
      </Section>

      <Section id="why" label="Why choose us" title="Simple, clear, direct">
        <div className="grid four">
          {trust.map(([ic, t, d]) => { const I = icons[ic]; return (
            <div key={t} className="trust reveal"><I aria-hidden="true" strokeWidth={1.3} /><h3>{t}</h3><p>{d}</p></div>) })}
        </div>
      </Section>

      <Services />
      <Professionals />
      <Products add={cart.add} />

      <Section id="cart" label="Your selection" title="Shopping cart">
        <Cart cart={cart} />
      </Section>

      <Section id="reviews" tone="light" label="Reviews" title="From our guests">
        {reviews.length ? (
          <div className="grid three">
            {reviews.map(r => (
              <figure key={r.id} className="card review reveal">
                <blockquote>{r.text}</blockquote>
                <figcaption><strong>{r.name}</strong>{r.date && <span>{r.date}</span>}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="empty reveal">
            <p>Guest reviews will appear here as they are received. If you have visited us, we would value your honest feedback.</p>
            <a className="btn dark-btn" {...ext} href={wa('Hello, I would like to share my feedback: ')}>Share your feedback</a>
          </div>
        )}
      </Section>

      <Section id="locations" label="Kolkata" title="Areas we serve" intro="These are areas served, not branch addresses. Message us to ask about yours.">
        <div className="grid four">
          {locations.map(l => (
            <a key={l} className="area reveal" {...ext} href={wa(`Hello, I would like to enquire about your services in ${l}, Kolkata.`)}>
              <MapPin aria-hidden="true" strokeWidth={1.3} /><h3>{l}</h3><span className="label">Kolkata</span><span className="more">Enquire</span>
            </a>
          ))}
        </div>
      </Section>

      <Section id="gallery" tone="light" label="Gallery" title="Location gallery" intro="Photographs of our service areas are coming soon.">
        <div className="gallery">
          {locationGallery.map(g => (
            <figure key={g.id} className="reveal">
              <Slot src={g.src} alt={g.caption || `Location photo ${g.id + 1}`} />
              {g.caption && <figcaption>{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </Section>

      <Section id="faq" label="Questions" title="Frequently asked">
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <div key={q} className={`qa ${open === i ? 'open' : ''}`}>
              <h3><button id={`q${i}`} aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                {q}<Plus aria-hidden="true" /></button></h3>
              <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} className="answer"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" tone="light" label="Contact" title="Speak with us directly">
        <div className="grid three">
          {[[Phone, 'Call', business.phone, tel, {}],
            [MessageCircle, 'WhatsApp', business.phone, wa(), ext],
            [Mail, 'Email', business.email, mail(undefined, 'Hello,\n\nI would like to know more about '), {}]
          ].map(([I, t, v, href, extra]) => (
            <a key={t} className="card contact reveal" href={href} {...extra}>
              <I aria-hidden="true" strokeWidth={1.3} /><h3>{t}</h3><span>{v}</span>
            </a>
          ))}
        </div>
      </Section>
    </main>
  )
}
