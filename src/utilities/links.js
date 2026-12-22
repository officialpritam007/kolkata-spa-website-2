import { business } from '../data/config'
import { inr } from './format'

export const tel = `tel:${business.phone}`
export const wa = (msg = `Hello ${business.name}, I would like to know more.`) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(msg)}`
export const mail = (subject = `Enquiry — ${business.name}`, body = '') =>
  `mailto:${business.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}` : ''}`

export const cartMessage = (items, total) => [
  `Hello ${business.name},`, '', 'I would like to enquire about these products:', '',
  ...items.map((i, n) => `${n + 1}. ${i.name}${i.sample ? ' (sample listing)' : ''}\n   ${i.qty} x ${inr(i.price)} = ${inr(i.price * i.qty)}`),
  '', `Estimated total: ${inr(total)}`, '', 'Please share availability and further details.'
].join('\n')
