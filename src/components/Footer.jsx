import { business } from '../data/config'
import { nav } from '../data/content'
import { services } from '../data/services'
import { locations } from '../data/locations'
import { wa, tel, mail } from '../utilities/links'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div><h2>{business.name}</h2><p>{business.description}</p></div>
        <nav aria-label="Quick links"><h3 className="label">Explore</h3>{nav.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}</nav>
        <nav aria-label="Services"><h3 className="label">Services</h3>{services.map(s => <a key={s.id} href="#services">{s.name}</a>)}</nav>
        <nav aria-label="Areas"><h3 className="label">Areas</h3>{locations.map(l => <a key={l} href="#locations">{l}</a>)}</nav>
        <div><h3 className="label">Contact</h3>
          <a href={tel}>{business.phone}</a>
          <a href={wa()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={mail()} className="email">{business.email}</a>
        </div>
      </div>
      <div className="wrap legal">
        <p>© {new Date().getFullYear()} {business.name}</p>
        <p>An independent business. Not affiliated with or endorsed by ITC Hotels; “ITC Royal Bengal” is used only to describe the area.</p>
      </div>
    </footer>
  )
}
