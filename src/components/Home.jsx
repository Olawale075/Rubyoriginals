import { Tshirt, Trousers, Cap } from './Garments.jsx'
import ProductCard from './ProductCard.jsx'
import { products } from '../data/products.js'

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div>
            <h1><span>Wear your</span><span>identity.</span></h1>
            <p>Streetwear with identity. Distinctive, wearable pieces for people who want their clothes to say who they are.</p>
            <a className="btn" href="#store">Visit the store</a>
          </div>
          <div className="look">
            <svg className="art" viewBox="0 0 420 390" role="img" aria-label="Concept illustration: T-shirt, trousers and cap">
              <g transform="translate(20 20) scale(1.25)"><Tshirt /></g>
              <g transform="translate(172 150) scale(1.2)"><Trousers /></g>
              <g transform="translate(238 0) scale(.8)"><Cap /></g>
            </svg>
          </div>
        </div>
      </div>
      <section>
        <div className="wrap">
          <h2>Collection 001:<br />The Identity Collection</h2>
          <p className="lede">Our first range is in development. These drawings show the direction, not final products.</p>
          <div className="grid">
            {products.slice(0, 3).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <a className="btn dark" href="#store">See all pieces</a>
        </div>
      </section>
    </>
  )
}
