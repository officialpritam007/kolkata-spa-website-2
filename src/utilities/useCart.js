import { useEffect, useState } from 'react'
import { products } from '../data/products'

const KEY = 'ks-cart-v1'
const MAX = 99

// Only known product ids and sane quantities are accepted; prices always come from the catalogue.
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    const out = {}
    for (const p of products) {
      const q = raw?.[p.id]
      if (Number.isInteger(q) && q > 0) out[p.id] = Math.min(q, MAX)
    }
    return out
  } catch { return {} }
}

export function useCart() {
  const [qty, setQty] = useState(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(qty)) } catch { /* storage blocked */ } }, [qty])

  const set = (id, n) => setQty(c => {
    const next = { ...c }
    if (n > 0) next[id] = Math.min(n, MAX); else delete next[id]
    return next
  })
  const items = products.filter(p => qty[p.id]).map(p => ({ ...p, qty: qty[p.id] }))
  return {
    items,
    count: items.reduce((s, i) => s + i.qty, 0),
    total: items.reduce((s, i) => s + i.qty * i.price, 0),
    add: id => setQty(c => ({ ...c, [id]: Math.min((c[id] || 0) + 1, MAX) })),
    set,
    clear: () => setQty({})
  }
}
