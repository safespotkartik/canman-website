import { Reveal } from './Reveal'

const PRODUCTS = [
  {
    title: 'Footwear Lockers',
    sub: 'Temples · Religious sites · Sports centres',
    desc: 'Self-service, staff-free footwear storage with QR-based access and real-time usage data for operators.',
  },
  {
    title: 'Bag Lockers',
    sub: 'Play arenas · Gyms · Pools',
    desc: 'Secure storage for personal belongings during activities — zero staff intervention required.',
  },
  {
    title: 'Multi-Utility Lockers',
    sub: 'Apartment complexes',
    desc: 'One locker bank, three jobs — delivery pickup, e-commerce returns, and laundry drop-and-collect.',
  },
  {
    title: 'Institutional Access',
    sub: 'Police · Courts · Record rooms',
    desc: 'Edge-AI authentication and deterministic access audit — privacy-safe access control for sensitive facilities.',
  },
]

export function Products() {
  return (
    <section id="products" className="section section--pad products">
      <div className="container">
        <Reveal className="products__head">
          <div className="eyebrow">Products</div>
          <h2 className="h2">One stack. Every secure-storage job.</h2>
          <p className="lead">
            Each product is an app on the Canman OS — so new use cases ship fast, with the same
            security, telemetry and reliability underneath.
          </p>
        </Reveal>

        <div className="card-grid">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.title} className="product" delay={i * 0.05}>
              <h3 className="product__title">{p.title}</h3>
              <div className="product__sub">{p.sub}</div>
              <p className="product__desc">{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
