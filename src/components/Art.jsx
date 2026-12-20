import { garments } from './Garments.jsx'

export default function Art({ id, label }) {
  const Garment = garments[id]
  return (
    <svg className="art" viewBox="0 0 200 200" role="img" aria-label={`Concept illustration: ${label}`}>
      <Garment />
    </svg>
  )
}
