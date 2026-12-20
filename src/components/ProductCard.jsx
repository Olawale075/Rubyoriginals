import Art from './Art.jsx'
import { STORE_URL } from '../data/products.js'

export default function ProductCard({ product }) {
  const { id, name, blurb, status, group, url } = product
  return (
    <a className="card" href={url || STORE_URL} target="_blank" rel="noopener noreferrer">
      <div className="shot"><Art id={id} label={name} /></div>
      <div className="info">
        <h3>{name}</h3>
        <p>{blurb}</p>
        <p className="meta">
          <span className={`st ${group === 'now' ? 'core' : 'later'}`}>{status}</span>
          <span>Price to be announced</span>
        </p>
      </div>
    </a>
  )
}
