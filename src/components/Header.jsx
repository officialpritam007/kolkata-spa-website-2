import { useEffect, useState } from 'react'
import { Menu, ShoppingBag, MessageCircle, Phone } from 'lucide-react'
import { business } from '../data/config'
import { nav } from '../data/content'
import { wa, tel } from '../utilities/links'
import Modal from './Modal'

export default function Header({ count, openCart }) {
  const [solid, setSolid] = useState(false)
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  // Close the drawer first, then scroll, so the body scroll lock is released.
  const go = id => e => {
    e.preventDefault(); setMenu(false)
    setTimeout(() => { document.getElementById(id)?.scrollIntoView(); history.replaceState(null, '', `#${id}`) }, 60)
  }
  return (
    <header className={`header ${solid ? 'solid' : ''}`}>
      <div className="bar">
        <a href="#home" className="brand" aria-label={`${business.name} — home`}>
          <strong>{business.shortName}</strong><small>{business.tagline}</small>
        </a>
        <nav className="links" aria-label="Main">
          {nav.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
        </nav>
        <div className="actions">
          <a className="btn gold sm wa-cta" href={wa()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us">
            <MessageCircle size={17} /><span>WhatsApp</span></a>
          <button className="icon-btn cart-btn" onClick={openCart} aria-label={`Open cart, ${count} items`}>
            <ShoppingBag />{count > 0 && <b className="badge">{count}</b>}
          </button>
          <button className="icon-btn burger" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu}><Menu /></button>
        </div>
      </div>
      <Modal open={menu} onClose={() => setMenu(false)} label="Menu" className="drawer">
        <nav className="drawer-links" aria-label="Mobile">
          {nav.map(([id, t], i) => <a key={id} href={`#${id}`} onClick={go(id)} style={{ '--i': i }}>{t}</a>)}
        </nav>
        <div className="drawer-cta">
          <a className="btn gold" href={wa()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />WhatsApp</a>
          <a className="btn line" href={tel}><Phone size={18} />Call</a>
        </div>
      </Modal>
    </header>
  )
}
