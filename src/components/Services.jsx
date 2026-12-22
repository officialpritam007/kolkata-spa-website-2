import { Check, MessageCircle } from 'lucide-react'
import { services } from '../data/services'
import { inr } from '../utilities/format'
import { wa } from '../utilities/links'
import Section from './Section'

export default function Services() {
  return (
    <Section id="services" tone="light" label="Services" title="Massage & spa services"
      intro="Clear prices, shown before you get in touch. Message us to ask what each service includes.">
      <div className="grid three">
        {services.map(s => (
          <article key={s.id} className="card service reveal">
            <p className="label">{s.category}</p>
            <h3>{s.name}</h3>
            <p>{s.description}</p>
            <ul className="ticks">{s.details.map(d => <li key={d}><Check size={15} aria-hidden="true" />{d}</li>)}</ul>
            <p className="price">{inr(s.price)}</p>
            <a className="btn dark-btn" target="_blank" rel="noopener noreferrer"
              href={wa(`Hello, I would like to enquire about the ${s.name} (${inr(s.price)}).`)}>
              <MessageCircle size={17} />Enquire on WhatsApp</a>
          </article>
        ))}
      </div>
    </Section>
  )
}
