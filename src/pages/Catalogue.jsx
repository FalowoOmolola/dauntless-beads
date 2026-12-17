import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { products, imageUrl } from '../data/products'

export default function Catalogue() {
  const { addToCart } = useOutletContext()
  const [filter, setFilter] = useState('All bags')
  const filters = ['All bags', 'Mini bags', 'Evening bags']
  const visible = products.filter(item => filter === 'All bags' || (filter === 'Mini bags' ? /mini/i.test(item.type) : /evening|crystal/i.test(item.type)))
  return <main className="page-main catalogue-page"><div className="page-intro animate-in"><span className="eyebrow">THE DAUNTLESS COLLECTION</span><h1>Find your <em>forever bag.</em></h1><p>Hand-beaded pieces, made slowly and meant to be kept.</p></div><div className="catalogue-toolbar"><span>{visible.length} pieces</span><div className="catalogue-filters" aria-label="Filter catalogue">{filters.map(item => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div></div><div className="section-wrap catalogue-grid">{visible.map(item => <article className="product-card animate-in" key={item.name}><div className="product-image"><img src={imageUrl(item.image)} alt={item.name}/><span className="product-label">{item.label}</span><button className="quick-add" onClick={addToCart}>Add to bag <span>+</span></button></div><div className="product-info"><div><h3>{item.name}</h3><p>{item.type}</p></div><strong>{item.price}</strong></div></article>)}</div></main>
}
