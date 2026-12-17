import { Link } from 'react-router-dom'

export default function Footer() {
  return <footer><Link className="wordmark" to="/">DAUNTLESS<span>BEADS</span></Link><p>Little treasures. Lasting impressions.</p><div className="footer-links"><Link to="/catalogue">Catalogue</Link><Link to="/contact">Contact</Link><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a></div><small>© 2026 Dauntless Beads. Made with intention.</small></footer>
}
