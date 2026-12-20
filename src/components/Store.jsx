import { useState } from 'react'
import ProductCard from './ProductCard.jsx'
import { products } from '../data/products.js'

const filters = [['all', 'All'], ['now', 'Launch focus'], ['later', 'Later']]
const colours = [['ruby', 'Ruby'], ['black', 'Black'], ['cream', 'Off-white']]

function Group({ label, items, value, onChange }) {
  return (
    <div role="group" aria-label={label}>
      {items.map(([id, text]) => (
        <button key={id} aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  )
}

export default function Store() {
  const [filter, setFilter] = useState('all')
  const [colour, setColour] = useState('ruby')
  const shown = products.filter(p => filter === 'all' || p.group === filter)

  return (
    <section>
      <div className="wrap">
        <h2>Store</h2>
        <p className="lede">Ordering isn't open yet. Preview the pieces below. Drawings and colours are concepts and may change.</p>
        <div className="bar">
          <Group label="Filter" items={filters} value={filter} onChange={setFilter} />
          <Group label="Preview colour" items={colours} value={colour} onChange={setColour} />
        </div>
        <div className="grid" id="shop" data-c={colour}>
          {shown.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
