import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  CORE_SERVICES,
  ENGAGEMENT_MODELS,
  HERO_METRICS,
  KEY_CLIENTS,
  TECH_PARTNERS,
} from '../data/rengaData';
import { Reveal } from '../components/Reveal';
import { GlobalPresenceMap } from '../components/GlobalPresenceMap';

const MARQUEE_LOGOS = [
  ...KEY_CLIENTS.slice(0, 6),
  ...TECH_PARTNERS.slice(0, 8),
];

export function HomePage() {
  const { scrollY } = useScroll();
  const imgScale = useTransform(scrollY, [0, 900], [1, 1.15]);
  const imgY = useTransform(scrollY, [0, 900], [0, 110]);

  return (
    <>
      {/* 1. Full-Bleed Dark Cinematic Hero */}
      <section className="hero-dark">
        <div className="hero-dark__bg" aria-hidden="true">
          <motion.img
            src="/hero_cinematic_hybrid_1772297961593.png"
            alt=""
            fetchPriority="high"
            style={{ scale: imgScale, y: imgY }}
          />
          <div className="hero-dark__scrim" />
        </div>

        <div className="container hero-dark__inner">
          <div className="hero-dark__content">
            <span className="micro-label micro-label--light">Renga Technologies • Est. 2018</span>
            <h1 className="hero-dark__title">
              <motion.span
                style={{ display: 'block' }}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                Engineering Intelligence.
              </motion.span>
              <motion.span
                className="hero-dark__accent"
                style={{ display: 'block' }}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                Enabling Transformation.
              </motion.span>
            </h1>

            <motion.p
              className="hero-dark__tagline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            >
              Global Products. Enterprise Solutions. Digital Innovation.
            </motion.p>
            <motion.p
              className="hero-dark__desc"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              Building secure, scalable digital solutions for government, development, and enterprise — creating measurable impact across Africa and South Asia.
            </motion.p>

            <motion.div
              className="hero-cta-group"
              style={{ marginBottom: 0 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to="/contact" className="btn btn-light">Start a Strategic Conversation</Link>
              <Link to="/capabilities" className="btn btn-ghost-light">Explore Capabilities</Link>
            </motion.div>
          </div>
        </div>

        <a href="#marquee" className="hero-scroll-cue" aria-label="Scroll to explore">
          <span>Scroll</span>
          <ChevronDown size={16} />
        </a>
      </section>

      {/* 2. Smooth Logo Marquee */}
      <section className="marquee-section" id="marquee">
        <div className="container">
          <div className="marquee-header">
            <span className="micro-label" style={{ marginBottom: 0 }}>Trusted By Industry Leaders &amp; Global Partners</span>
            <Link to="/clients" className="text-link">View All 36 Institutions &amp; Alliances →</Link>
          </div>
        </div>
        <div className="marquee-viewport">
          <div className="marquee-track">
            {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS].map((item, idx) => (
              <div className="marquee-item" key={`${item.name}-${idx}`}>
                <img src={item.logo} alt={item.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Signature Brand-Purple KPI Band */}
      <section className="kpi-band">
        <div className="container">
          <div className="kpi-band__grid">
            {HERO_METRICS.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.05} className="kpi-band__cell">
                <span className="kpi-band__num">
                  {m.value}
                  {m.suffix}
                </span>
                <span className="kpi-band__label">{m.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Swiss Editorial Numbered Services */}
      <section className="section">
        <div className="container">
          <Reveal className="editorial-split-head">
            <div>
              <span className="micro-label">What We Do</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Precision engineering across five core disciplines.
              </h2>
            </div>
            <Link to="/capabilities" className="text-link">
              Full Capabilities &amp; Tech Stack →
            </Link>
          </Reveal>

          <div className="editorial-list">
            {CORE_SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={idx * 0.04}>
                <Link to="/capabilities#services" className="editorial-row">
                  <span className="editorial-row__num">0{idx + 1}</span>
                  <h3 className="editorial-row__title">{svc.title}</h3>
                  <p className="editorial-row__desc">{svc.description}</p>
                  <span className="editorial-row__arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Curated Sectors Visual Triptych */}
      <section className="section section--tinted">
        <div className="container">
          <Reveal className="editorial-split-head">
            <div>
              <span className="micro-label">Solutions &amp; Industries</span>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                Eight enterprise platforms. Six high-impact sectors.
              </h2>
            </div>
            <Link to="/solutions" className="text-link">
              Explore Products &amp; Industries →
            </Link>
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
        </div>
      </section>

      {/* 6. Dark Delivery & Credentials Contrast Band */}
      <section className="section section--dark">
        <div className="container">
          <Reveal className="section-header section-header--center">
            <span className="micro-label">Delivery Excellence</span>
            <h2 className="section-heading">Certified standards. Outcome-driven execution.</h2>
            <p className="section-sub">
              ISO 9001, ISO/IEC 27001, ISO/IEC 20000, CMMI Level 3, ISO 14001, and 5× ICTA Grade 1 accredited delivery across every engagement.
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
            <Link to="/about#credentials" className="text-link" style={{ color: '#c99ef2' }}>
              View Certifications &amp; Kenyan ICTA Credentials →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7. Global Presence (Outlined Map + Clean Points Only) */}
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

      {/* Strategic CTA */}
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
              <Link to="/about" className="btn btn-secondary">Explore Who We Are</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
