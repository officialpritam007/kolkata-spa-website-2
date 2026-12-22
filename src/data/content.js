import { business } from './config'
import { services } from './services'
import { locations } from './locations'
import { inr } from '../utilities/format'

export const nav = [['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['professionals', 'Professionals'],
  ['products', 'Products'], ['reviews', 'Reviews'], ['locations', 'Locations'], ['contact', 'Contact']]

export const trust = [
  ['BadgeIndianRupee', 'Prices up front', 'Every service and product shows its price in rupees before you contact us.'],
  ['MessageCircle', 'Direct contact', 'Speak with us on WhatsApp, by phone or by email. No forms and no accounts.'],
  ['MapPin', 'Eight areas served', 'We serve selected areas of Kolkata around ITC Royal Bengal.'],
  ['ShieldCheck', 'No online payment', 'This website never asks for card or bank details.']
]

export const faqs = [
  ['What services are available?', `We list ${services.map(s => s.name).join(', ')}.`],
  ['What are the prices?', services.map(s => `${s.name}: ${inr(s.price)}`).join(' · ')],
  ['How do I make contact?', `Call or WhatsApp ${business.phone}, or email ${business.email}.`],
  ['Which areas are served?', `${locations.join(', ')} in Kolkata.`],
  ['How do product enquiries work?', 'Add products to your cart, then send the list to us by WhatsApp or email. No payment is taken on this website.'],
  ['How do I enquire about a specific professional?', 'Open their profile and tap the WhatsApp button. Their name is filled into the message for you.']
]
