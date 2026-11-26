import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { CORE_PILLARS, ENGAGEMENT_MODELS, HERO_METRICS } from '../data/rengaData';
import { Reveal } from '../components/Reveal';
import { GlobalPresenceMap } from '../components/GlobalPresenceMap';

export function HomePage() {
  const { scrollY } = useScroll();
  const imgScale = useTransform(scrollY, [0, 800], [1, 1.14]);
  const imgY = useTransform(scrollY, [0, 800], [0, 96]);

  return (
    <>
      <section className="hero">
        <div className="hero-visual" aria-hidden="true">
          <motion.img
            src="/hero_cinematic_hybrid_1772297961593.png"
            alt=""
            fetchPriority="high"
            style={{ scale: imgScale, y: imgY }}
          />
          <div className="data-stream-line line-1" />
          <div className="data-stream-line line-2" />
          <div className="data-stream-line line-3" />
        </div>

        <div className="container hero-inner">
          <div className="hero-content">
            <span className="micro-label">Renga Technologies • Established 2018</span>
            <h1 className="hero-title">
              <motion.span
                style={{ display: 'block' }}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                Engineering Intelligence.
              </motion.span>
              <motion.span
                className="accent-word"
                style={{ display: 'block' }}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                Enabling Transformation.
              </motion.span>
            </h1>

            <motion.p
              className="hero-tagline"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            >
              Global Products. Enterprise Solutions. Digital Innovation.
            </motion.p>
            <motion.p
              className="hero-desc"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            >
              A technology and consulting company building secure, scalable digital solutions for government, development, and enterprise — creating measurable impact at scale.
            </motion.p>

            <motion.div
              className="hero-cta-group"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to="/contact" className="btn btn-primary">Start a Strategic Conversation</Link>
              <Link to="/capabilities" className="btn btn-secondary">Explore Capabilities</Link>
            </motion.div>
          </div>

          <Reveal className="hero-kpi-strip">
            {HERO_METRICS.map((m) => (
              <div className="kpi-cell" key={m.label}>
                <span className="kpi-num">
                  {m.value}
                  {m.suffix && <span>{m.suffix}</span>}
                </span>
                <span className="kpi-text">{m.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <Reveal className="section-header section-header--center">
            <span className="micro-label">Who We Are</span>
            <h2 className="section-heading">Built for institutions that demand reliability at scale.</h2>
            <p className="section-sub">
              Combining domain expertise, modern engineering, and disciplined execution across our Kenya Headquarters and India Development Centre.
            </p>
          </Reveal>

          <div className="grid-3">
            {CORE_PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.08} className="editorial-col">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </Reveal>
            ))}
          </div>

          <Reveal style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/about" className="text-link">
              Explore Our Purpose, Certifications &amp; Credentials →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-header section-header--center">
            <span className="micro-label">Solutions &amp; Sectors</span>
            <h2 className="section-heading">Domain-focused architectures for high-impact industries.</h2>
            <p className="section-sub">
              Eight enterprise platforms and end-to-end engineering capabilities tailored for governments, financial institutions, and global enterprises.
            </p>
          </Reveal>

          <div className="grid-3">
            <Reveal delay={0.05}>
              <article className="industry-card">
                <img src="/industry_gov_1772303292960.png" alt="Government & Public Sector" loading="lazy" />
                <div className="industry-scrim" />
                <div className="industry-content">
                  <h3>Government &amp; Public Sector</h3>
                  <p>Citizen-centric platforms, digital identity, and regulatory management systems.</p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.12}>
              <article className="industry-card">
                <img src="/industry_finance_1772303369091.png" alt="BFSI & Private Enterprises" loading="lazy" />
                <div className="industry-scrim" />
                <div className="industry-content">
                  <h3>BFSI &amp; Private Enterprises</h3>
                  <p>Secure financial infrastructure, GRC, ERP, and scalable enterprise modernization.</p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.19}>
              <article className="industry-card">
                <img src="/industry_health_1772303384178.png" alt="Agriculture, Manufacturing & Donors" loading="lazy" />
                <div className="industry-scrim" />
                <div className="industry-content">
                  <h3>Agriculture, Manufacturing &amp; Donors</h3>
                  <p>End-to-end supply chain traceability, M&amp;E platforms, and transparent impact delivery.</p>
                </div>
              </article>
            </Reveal>
          </div>

          <Reveal style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '2rem', marginTop: '3rem' }}>
            <Link to="/solutions#products" className="text-link">View 8 Enterprise Products →</Link>
            <Link to="/solutions#industries" className="text-link">Explore All 6 Industries →</Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal className="section-header section-header--center">
            <span className="micro-label">Delivery Excellence</span>
            <h2 className="section-heading">Certified standards. Outcome-driven execution.</h2>
            <p className="section-sub">
              ISO 9001, ISO/IEC 27001, ISO/IEC 20000, CMMI Level 3, and 5× ICTA Grade 1 accredited delivery across every engagement.
            </p>
          </Reveal>

          <div className="grid-4">
            {ENGAGEMENT_MODELS.map((model, i) => (
              <Reveal key={model.title} delay={i * 0.06} className="engagement-item">
                <h4>{model.title}</h4>
                <p>{model.description}</p>
              </Reveal>
            ))}
          </div>

          <Reveal style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/capabilities" className="text-link" style={{ color: '#c99ef2' }}>
              Explore Delivery Lifecycle &amp; Capabilities →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-header section-header--center">
            <span className="micro-label">Global Presence</span>
            <h2 className="section-heading">Operating across regions. Delivering with precision.</h2>
            <p className="section-sub">
              Headquartered in Nairobi, Kenya with our Offshore Development Centre in India, serving 6 country markets across Africa and South Asia.
            </p>
          </Reveal>

          <Reveal>
            <GlobalPresenceMap />
          </Reveal>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container" style={{ textAlign: 'center', maxWidth: 760 }}>
          <Reveal>
            <span className="micro-label">Partner With Renga</span>
            <h2 className="section-heading" style={{ marginInline: 'auto' }}>
              We look forward to exploring how we can work together.
            </h2>
            <p className="section-sub" style={{ marginInline: 'auto', marginBottom: '2.25rem' }}>
              Connect with our Nairobi headquarters or global delivery centre to discuss your next digital transformation initiative.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/contact" className="btn btn-primary">Start a Strategic Conversation</Link>
              <Link to="/clients" className="btn btn-secondary">View Clients &amp; Partners</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
