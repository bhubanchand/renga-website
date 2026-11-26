import { INDUSTRIES, PRODUCTS } from '../data/rengaData';
import { Reveal } from '../components/Reveal';

export function SolutionsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="micro-label">Products &amp; Industries</span>
          <h1 className="hero-title" style={{ maxWidth: 880 }}>
            Solutions Built for <span className="accent-word">Scale.</span>
          </h1>
          <p className="section-sub">
            A comprehensive suite of enterprise platforms and domain-focused industry solutions that drive governance, traceability, and inclusive impact.
          </p>
        </div>
      </section>

      <section className="section section--tinted" id="products">
        <div className="container">
          <Reveal className="section-header">
            <span className="micro-label">Our Product Portfolio</span>
            <h2 className="section-heading">Eight enterprise platforms engineered for institutional resilience.</h2>
          </Reveal>

          <Reveal className="product-index">
            {PRODUCTS.map((prod) => (
              <div className="product-cell" key={prod.num}>
                <span className="product-index-num">{prod.num}</span>
                <div>
                  <h3>{prod.title}</h3>
                  <p>{prod.description}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section" id="industries">
        <div className="container">
          <Reveal className="section-header">
            <span className="micro-label">Industries &amp; Solutions</span>
            <h2 className="section-heading">Domain-focused solutions that solve real industry challenges.</h2>
          </Reveal>

          <div className="grid-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.title} delay={(i % 3) * 0.08}>
                <article className="industry-card">
                  <img src={ind.image} alt={ind.title} loading="lazy" />
                  <div className="industry-scrim" />
                  <div className="industry-content">
                    <h3>{ind.title}</h3>
                    <p>{ind.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
