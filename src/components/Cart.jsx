import { useState } from 'react'
import { Minus, Plus, Trash2, MessageCircle, Mail } from 'lucide-react'
import { business } from '../data/config'
import { inr } from '../utilities/format'
import { wa, mail, cartMessage } from '../utilities/links'

export default function Cart({ cart, onBrowse }) {
  const [sent, setSent] = useState('')
  const { items, total, set, clear } = cart
  if (!items.length) return (
    <div className="empty">
      <p>Your cart is empty.</p>
      <a className="btn line" href="#products" onClick={onBrowse}>Browse products</a>
    </div>
  )
  const msg = cartMessage(items, total)
  return (
    <div className="cart">
      <ul>
        {items.map(i => (
          <li key={i.id}>
            <div className="cart-name"><strong>{i.name}</strong><span>{inr(i.price)} each{i.sample && ' · Sample'}</span></div>
            <div className="qty">
              <button onClick={() => set(i.id, i.qty - 1)} aria-label={`Decrease ${i.name}`}><Minus size={16} /></button>
              <output aria-label={`Quantity of ${i.name}`}>{i.qty}</output>
              <button onClick={() => set(i.id, i.qty + 1)} aria-label={`Increase ${i.name}`}><Plus size={16} /></button>
            </div>
            <span className="line-total">{inr(i.qty * i.price)}</span>
            <button className="icon-btn" onClick={() => set(i.id, 0)} aria-label={`Remove ${i.name}`}><Trash2 size={18} /></button>
          </li>
        ))}
      </ul>
      <p className="total"><span>Estimated total</span><strong>{inr(total)}</strong></p>
      <div className="row">
        <a className="btn gold" href={wa(msg)} target="_blank" rel="noopener noreferrer" data-cart="wa"
          onClick={() => setSent('WhatsApp')}><MessageCircle size={18} />Enquire on WhatsApp</a>
        <a className="btn line" href={mail(`Product enquiry — ${business.name}`, msg)} data-cart="mail"
          onClick={() => setSent('your email app')}><Mail size={18} />Enquire by email</a>
      </div>
      <button className="text-btn" onClick={() => { clear(); setSent('') }}>Clear cart</button>
      <p className="note" role="status">{sent
        ? `Opening ${sent}. Your enquiry reaches us only after you press send there.`
        : 'This is an enquiry, not an order. No payment is taken on this website.'}</p>
    </div>
  )
}
