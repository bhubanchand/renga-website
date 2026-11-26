import {
  CORE_PILLARS,
  GLOBAL_CERTIFICATIONS,
  ICTA_CREDENTIALS,
  IMPACT_PILLARS,
  PURPOSE_VISION_APPROACH,
} from '../data/rengaData';
import { Reveal } from '../components/Reveal';
import { GlobalPresenceMap } from '../components/GlobalPresenceMap';

export function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="micro-label">About Renga Technologies</span>
          <h1 className="hero-title" style={{ maxWidth: 860 }}>
            Who We <span className="accent-word">Are.</span>
          </h1>
          <p className="section-sub">
            A technology and consulting company that builds digital solutions for government, development, and enterprise, creating measurable impact at scale.
          </p>
        </div>
      </section>

      <section className="section" id="who-we-are">
        <div className="container">
          <div className="grid-3">
            {CORE_PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.08} className="editorial-col">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </Reveal>
            ))}
          </div>

          <div className="grid-3" id="purpose" style={{ marginTop: '4rem' }}>
            {PURPOSE_VISION_APPROACH.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08} className="pva-item">
                <span>{item.label}</span>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="footprint-strip">
            <span>Kenya Headquarters</span>
            <span className="dot" aria-hidden="true" />
            <span>India Development Centre</span>
            <span className="dot" aria-hidden="true" />
            <span>Global Market Presence</span>
          </Reveal>
        </div>
      </section>

      <section className="section section--tinted" id="credentials">
        <div className="container">
          <Reveal className="section-header">
            <span className="micro-label">Certifications &amp; Credentials</span>
            <h2 className="section-heading">Globally recognized standards and national accreditations.</h2>
            <p className="section-sub">
              Adherence to internationally recognized standards for quality, security, and service delivery.
            </p>
          </Reveal>

          <div className="grid-5" style={{ marginBottom: '3.5rem' }}>
            {GLOBAL_CERTIFICATIONS.map((cert, i) => (
              <Reveal key={cert.title} delay={i * 0.05} className="cert-item">
                <h4>{cert.title}</h4>
                <p>{cert.subtitle}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="icta-box" style={{ scrollMarginTop: 100 }}>
            <div id="icta" className="icta-head">
              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>Kenyan Credentials &amp; Accreditations</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                  Registered and accredited in Kenya for the provision of ICT products, services, and solutions.
                </p>
              </div>
              <span className="icta-pill">ICT Authority | Kenya</span>
            </div>
            <div className="grid-5">
              {ICTA_CREDENTIALS.map((cred) => (
                <div className="icta-cell" key={cred}>
                  <span>ICTA Grade 1</span>
                  <strong>{cred}</strong>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="presence">
        <div className="container">
          <Reveal className="section-header">
            <span className="micro-label">Global Presence &amp; Impact</span>
            <h2 className="section-heading">A trusted partner across regions, industries, and communities.</h2>
          </Reveal>

          <Reveal style={{ marginBottom: '4rem' }}>
            <GlobalPresenceMap />
          </Reveal>

          <div className="sub-heading-bar">The Impact We Create</div>
          <div className="grid-3">
            {IMPACT_PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.08} className="editorial-col">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
