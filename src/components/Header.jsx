import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header({ cart, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <><div className="announcement"><span>✳</span> FREE SHIPPING ON ORDERS OVER ₦100,000 <span>✳</span></div><header className="site-header">
    <button className="icon-button menu-toggle" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
    <nav className={menuOpen ? 'nav-links open' : 'nav-links'}><NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink><NavLink to="/catalogue" onClick={() => setMenuOpen(false)}>Catalogue</NavLink><NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink></nav>
    <Link className="wordmark" to="/">DAUNTLESS<span>BEADS</span></Link>
    <div className="header-actions"><Link className="icon-button search-button" to="/catalogue" aria-label="Browse catalogue"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="1.5"/><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.5"/></svg></Link><button className="icon-button bag-button" aria-label={`Shopping bag, ${cart} items`} onClick={onCartClick}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 8h16l-1 13H5L4 8Z" stroke="currentColor" strokeWidth="1.5"/><path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.5"/></svg><span className="cart-count">{cart}</span></button></div>
  </header></>
}
