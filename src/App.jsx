import { Link, Route, Routes } from 'react-router-dom'
import StorefrontLayout from './components/StorefrontLayout'
import Home from './pages/Home'
import Catalogue from './pages/Catalogue'
import Contact from './pages/Contact'

export default function App() {
  return <Routes>
    <Route element={<StorefrontLayout />}>
      <Route index element={<Home />} />
      <Route path="catalogue" element={<Catalogue />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<main className="page-intro not-found"><span className="eyebrow">A LITTLE LOST?</span><h1>That page <em>isn't here.</em></h1><Link className="button button-light" to="/">Back home ↗</Link></main>} />
    </Route>
  </Routes>
}
