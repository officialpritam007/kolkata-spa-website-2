import { useState } from 'react'
import { Plus } from 'lucide-react'
import { products } from '../data/products'
import { inr } from '../utilities/format'
import Section from './Section'
import Slot from './Slot'

export default function Products({ add }) {
  const cats = ['All', ...new Set(products.map(p => p.category))]
  const [cat, setCat] = useState('All')
  const [said, setSaid] = useState('')
  return (
    <Section id="products" tone="light" label="Boutique" title="Products"
      intro={products.some(p => p.sample) ? 'Items marked “Sample” are examples while the catalogue is being confirmed. Please ask us about availability and price.' : ''}>
      <div className="filters" role="group" aria-label="Filter by category">
        {cats.map(c => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="grid three">
        {products.filter(p => cat === 'All' || p.category === cat).map(p => (
          <article key={p.id} className="card product">
            <div className="product-media">
              <Slot src={p.image} alt={p.name} />
              {p.sample && <span className="tag">Sample</span>}
            </div>
            <p className="label">{p.category}</p>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div className="buy">
              <span className="price">{inr(p.price)}</span>
              <button className="btn dark-btn sm" onClick={() => { add(p.id); setSaid(`${p.name} added to cart`) }}
                aria-label={`Add ${p.name} to cart`}><Plus size={16} />Add to Cart</button>
            </div>
          </article>
        ))}
      </div>
      <p className="sr-only" role="status">{said}</p>
    </Section>
  )
}
