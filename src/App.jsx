import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import Modal from './components/Modal'
import Cart from './components/Cart'
import Home from './pages/Home'
import { useCart } from './utilities/useCart'
import { wa } from './utilities/links'

export default function App() {
  const cart = useCart()
  const [drawer, setDrawer] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  const browse = e => {
    e.preventDefault(); setDrawer(false)
    setTimeout(() => document.getElementById('products').scrollIntoView(), 60)
  }
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header count={cart.count} openCart={() => setDrawer(true)} />
      <Home cart={cart} />
      <Footer />
      <a className="float" href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={26} /></a>
      <Modal open={drawer} onClose={() => setDrawer(false)} label="Shopping cart" className="drawer cart-drawer">
        <h2>Your cart</h2>
        <Cart cart={cart} onBrowse={browse} />
      </Modal>
    </>
  )
}
