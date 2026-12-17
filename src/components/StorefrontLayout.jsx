import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function StorefrontLayout() {
  const [cart, setCart] = useState(0)
  const [cartOpen, setCartOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const elements = document.querySelectorAll('.animate-in')
    if (!('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    elements.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [location.pathname])

  const addToCart = () => setCart(count => count + 1)

  return <>
    <Header cart={cart} onCartClick={() => setCartOpen(open => !open)} />
    <Outlet context={{ addToCart }} />
    <Footer />
    {cartOpen && <aside className="cart-panel"><button className="cart-close" onClick={() => setCartOpen(false)} aria-label="Close bag">×</button><span className="eyebrow">YOUR LITTLE TREASURES</span><h2>Your bag <em>({cart})</em></h2>{cart ? <><p>{cart} beautiful {cart === 1 ? 'find' : 'finds'} in your bag.</p><Link className="button button-light" to="/catalogue" onClick={() => setCartOpen(false)}>Keep exploring ↗</Link></> : <><p>It's waiting for a little something special.</p><Link className="button button-outline" to="/catalogue" onClick={() => setCartOpen(false)}>Find your bag ↗</Link></>}</aside>}
  </>
}
