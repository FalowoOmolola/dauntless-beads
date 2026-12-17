import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Catalogue from './pages/Catalogue'
import Contact from './pages/Contact'
import './App.css'

function Storefront() {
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
  return <><Header cart={cart} onCartClick={() => setCartOpen(!cartOpen)}/><Routes>
    <Route path="/" element={<Home addToCart={() => setCart(cart + 1)}/>}/>
    <Route path="/catalogue" element={<Catalogue addToCart={() => setCart(cart + 1)}/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="*" element={<main className="page-intro not-found"><span className="eyebrow">A LITTLE LOST?</span><h1>That page <em>isn't here.</em></h1><Link className="button button-light" to="/">Back home ↗</Link></main>}/>
  </Routes><Footer/>{cartOpen && <aside className="cart-panel"><button className="cart-close" onClick={() => setCartOpen(false)} aria-label="Close bag">×</button><span className="eyebrow">YOUR LITTLE TREASURES</span><h2>Your bag <em>({cart})</em></h2>{cart ? <><p>{cart} beautiful {cart === 1 ? 'find' : 'finds'} in your bag.</p><Link className="button button-light" to="/catalogue" onClick={() => setCartOpen(false)}>Keep exploring ↗</Link></> : <><p>It's waiting for a little something special.</p><Link className="button button-outline" to="/catalogue" onClick={() => setCartOpen(false)}>Find your bag ↗</Link></>}</aside>}</>
}

export default function App() { return <BrowserRouter><Storefront/></BrowserRouter> }
