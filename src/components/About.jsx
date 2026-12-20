import { packaging, values } from '../data/products.js'

export default function About() {
  return (
    <>
      <section className="story" id="story">
        <div className="wrap">
          <h2>Born from a name. Built on identity.</h2>
          <p>Ruby Originals is a streetwear brand built around individuality, confidence and personal identity. We aim for premium-accessible clothing: considered, distinctive and easy to style, whether it's an ordinary day or a night out.</p>
          <div className="vm">
            <div><h3>Our vision</h3><p>A recognised streetwear and fashion brand known for distinctive identity, consistent quality and a strong connection with its customers.</p></div>
            <div><h3>Our mission</h3><p>To create thoughtfully designed, wearable clothing and accessories that help people express their individuality with confidence, backed by reliable service.</p></div>
          </div>
        </div>
      </section>
      <section id="promise">
        <div className="wrap">
          <h2>What we're holding ourselves to</h2>
          <div className="values">
            {values.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>Packaging direction</h2>
          <div className="grid">
            {packaging.map(p => (
              <figure key={p.label}>
                <svg className="art" viewBox="0 0 200 160" role="img" aria-label={`Packaging concept: ${p.label}`}>
                  <path d="M30 55L100 30L170 55V120L100 148L30 120Z" fill={p.fill} />
                  <path d="M30 55L100 80L170 55M100 80V148" fill="none" stroke={p.line} strokeWidth="2" />
                  <text transform="translate(65 108) skewY(19)" textAnchor="middle" fontFamily="Anton,Impact,sans-serif" fontSize="20" fill={p.text}>RUBY</text>
                </svg>
                <figcaption>{p.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
