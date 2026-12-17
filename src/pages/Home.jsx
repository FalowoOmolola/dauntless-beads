import { Link, useOutletContext } from 'react-router-dom'
import { products, imageUrl } from '../data/products'

const categories = [
  { title: 'The minis', image: 'photo-1584917865442-de89df76afd3' },
  { title: 'Evening bags', image: 'photo-1591561954557-26941169b49e' },
  { title: 'Everyday pieces', image: 'photo-1590874103328-eac38a683ce7' },
  { title: 'Pearl collection', image: 'photo-1584917865442-de89df76afd3' },
]

export default function Home() {
  const { addToCart } = useOutletContext()
  return <>
    <section className="home-campaign">
      <div className="campaign-panels">
        <img src={imageUrl('photo-1591561954557-26941169b49e', 1100)} alt="Handcrafted bag from the new collection" />
        <img src={imageUrl('photo-1584917865442-de89df76afd3', 1100)} alt="Beaded evening bag detail" />
        <img src={imageUrl('photo-1590874103328-eac38a683ce7', 1100)} alt="A statement bag for a special occasion" />
      </div>
      <div className="campaign-overlay"><span className="eyebrow">A NEW SEASON OF</span><h1><em>New</em> BEADED<br/>COLLECTION</h1><span className="campaign-ribbon">HAND-BEADED STATEMENT BAGS</span><Link className="button button-light" to="/catalogue">Shop now</Link></div>
      <div className="campaign-caption">MADE BY HAND <span>✳</span> MADE TO BE KEPT</div>
    </section>

    <section className="home-categories animate-in"><div className="home-section-title"><span className="eyebrow">A LITTLE SOMETHING FOR EVERY OCCASION</span><h2>Shop by <em>mood.</em></h2></div><div className="home-category-grid">{categories.map((category, index) => <Link className="home-category" to="/catalogue" key={category.title}><img src={imageUrl(category.image, 700)} alt={category.title}/><span className="home-category-name">{category.title} <b>↗</b></span><span className="home-category-index">0{index + 1}</span></Link>)}</div></section>

    <section className="home-about animate-in"><div className="about-collage"><img className="about-main" src={imageUrl('photo-1529139574466-a303027c1d8b', 1000)} alt="A portrait celebrating personal style"/><img className="about-side" src={imageUrl('photo-1539109136881-3be0616acf4b', 500)} alt="A fashion portrait"/><img className="about-detail" src={imageUrl('photo-1590874103328-eac38a683ce7', 500)} alt="Hand-finished bag detail"/></div><div className="about-copy"><h2>ABOUT US</h2><p>Welcome to our boutique beading brand, where fashion meets individuality.</p><p>We curate a meticulously crafted collection that celebrates unique style, embraces diversity, and empowers individuals to express their true selves through fashion. Discover gorgeous bags that reflect your quality, comfort, and confidence, allowing you to make a bold statement with every step you take.</p><Link className="button button-light" to="/contact">Contact us</Link></div></section>

    <section className="home-favourites animate-in"><div className="home-section-title"><span className="eyebrow">THE PIECES EVERYONE LOVES</span><h2>Shop the <em>favourites.</em></h2></div><div className="home-favourite-grid">{products.slice(0, 4).map((item, index) => <article className="product-card animate-in" key={item.name}><div className="product-image"><img src={imageUrl(item.image)} alt={item.name}/><span className="product-label">{index === 0 ? 'BESTSELLER' : item.label}</span><button className="quick-add" onClick={addToCart}>Add to bag <span>+</span></button></div><div className="product-info"><div><h3>{item.name}</h3><p>{item.type}</p></div><strong>{item.price}</strong></div></article>)}</div><Link className="text-link home-all-link" to="/catalogue">Shop all bags <span>↗</span></Link></section>
  </>
}
