import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  hideBrandLogo?: boolean;
}

type MegaKey = 'company' | 'capabilities' | 'solutions' | null;

export function Navbar({ hideBrandLogo = false }: NavbarProps) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<MegaKey>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const isDarkHeroTop = pathname === '/' && !scrolled && !openMega;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMega(null);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMega(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleEnter = (key: MegaKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMega(key);
  };

  const handleLeave = () => {
    closeTimer.current = window.setTimeout(() => setOpenMega(null), 140);
  };

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}${isDarkHeroTop ? ' is-hero-dark' : ''}`}
        onMouseLeave={handleLeave}
      >
        <div className="nav-inner">
          <Link to="/" className="brand-logo" aria-label="Renga Technologies Home">
            <img
              src="/renga-logo.png"
              alt="Renga Technologies"
              style={{
                opacity: hideBrandLogo ? 0 : 1,
                filter: isDarkHeroTop ? 'brightness(0) invert(1)' : 'none',
                transition: 'opacity 0.2s ease, filter 0.35s ease',
              }}
            />
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="nav-list">
              <li
                className={`nav-item${openMega === 'company' ? ' is-open' : ''}`}
                onMouseEnter={() => handleEnter('company')}
              >
                <button
                  type="button"
                  className={`nav-trigger${pathname === '/about' ? ' is-current' : ''}`}
                  aria-expanded={openMega === 'company'}
                  onClick={() => setOpenMega(openMega === 'company' ? null : 'company')}
                >
                  Company <ChevronDown size={14} />
                </button>
              </li>

              <li
                className={`nav-item${openMega === 'capabilities' ? ' is-open' : ''}`}
                onMouseEnter={() => handleEnter('capabilities')}
              >
                <button
                  type="button"
                  className={`nav-trigger${pathname === '/capabilities' ? ' is-current' : ''}`}
                  aria-expanded={openMega === 'capabilities'}
                  onClick={() => setOpenMega(openMega === 'capabilities' ? null : 'capabilities')}
                >
                  Capabilities <ChevronDown size={14} />
                </button>
              </li>

              <li
                className={`nav-item${openMega === 'solutions' ? ' is-open' : ''}`}
                onMouseEnter={() => handleEnter('solutions')}
              >
                <button
                  type="button"
                  className={`nav-trigger${pathname === '/solutions' ? ' is-current' : ''}`}
                  aria-expanded={openMega === 'solutions'}
                  onClick={() => setOpenMega(openMega === 'solutions' ? null : 'solutions')}
                >
                  Solutions <ChevronDown size={14} />
                </button>
              </li>

              <li className="nav-item" onMouseEnter={() => setOpenMega(null)}>
                <Link
                  to="/clients"
                  className={`nav-trigger${pathname === '/clients' ? ' is-current' : ''}`}
                >
                  Clients &amp; Partners
                </Link>
              </li>
            </ul>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link to="/contact" className={`btn nav-cta ${isDarkHeroTop ? 'btn-light' : 'btn-primary'}`}>
              Start a Conversation
            </Link>
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>

          <AnimatePresence>
            {openMega && (
              <motion.div
                key={openMega}
                className="mega-panel"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => handleEnter(openMega)}
              >
                {openMega === 'company' && (
                  <div className="mega-grid">
                    <div className="mega-feature">
                      <span className="eyebrow">Who We Are</span>
                      <h4>Engineering Intelligence. Enabling Transformation.</h4>
                      <p>
                        Established in 2018, Renga Technologies builds secure, scalable digital solutions for government, development, and enterprise.
                      </p>
                      <Link to="/about" className="text-link">Explore Company Profile →</Link>
                    </div>
                    <div>
                      <div className="mega-col-title">Organization</div>
                      <ul className="mega-links">
                        <li><Link to="/about#who-we-are"><strong>Who We Are</strong><span>People, Technology &amp; Impact</span></Link></li>
                        <li><Link to="/about#purpose"><strong>Purpose, Vision &amp; Approach</strong><span>Institutional mission &amp; values</span></Link></li>
                        <li><Link to="/about#presence"><strong>Global Presence &amp; Impact</strong><span>6 Country Markets across Africa &amp; South Asia</span></Link></li>
                      </ul>
                    </div>
                    <div>
                      <div className="mega-col-title">Governance &amp; Trust</div>
                      <ul className="mega-links">
                        <li><Link to="/about#credentials"><strong>Global Certifications</strong><span>ISO 9001, 27001, 20000, 14001 &amp; CMMI L3</span></Link></li>
                        <li><Link to="/about#icta"><strong>ICT Authority | Kenya</strong><span>5× ICTA Grade 1 Accreditations</span></Link></li>
                        <li><Link to="/clients"><strong>Clients &amp; Partners</strong><span>11 Key Institutions &amp; 25 Global Partners</span></Link></li>
                      </ul>
                    </div>
                  </div>
                )}

                {openMega === 'capabilities' && (
                  <div className="mega-grid">
                    <div className="mega-feature">
                      <span className="eyebrow">What We Do</span>
                      <h4>End-to-End Engineering &amp; Consulting</h4>
                      <p>
                        Secure, interoperable systems engineered across cloud, data, AI/ML, geospatial, and enterprise security.
                      </p>
                      <Link to="/capabilities" className="text-link">View All Capabilities →</Link>
                    </div>
                    <div>
                      <div className="mega-col-title">Services &amp; Stack</div>
                      <ul className="mega-links">
                        <li><Link to="/capabilities#services"><strong>5 Core Services</strong><span>Engineering, Integration, Infrastructure, Security, Training</span></Link></li>
                        <li><Link to="/capabilities#capabilities"><strong>6 Capability Domains</strong><span>Cloud, AI &amp; Data, Enterprise Solutions</span></Link></li>
                        <li><Link to="/capabilities#stack"><strong>Technology Stack</strong><span>DevOps, GIS, Analytics &amp; Compliance</span></Link></li>
                      </ul>
                    </div>
                    <div>
                      <div className="mega-col-title">Execution</div>
                      <ul className="mega-links">
                        <li><Link to="/capabilities#delivery"><strong>Delivery Approach</strong><span>Discover → Design → Build → Deploy → Sustain</span></Link></li>
                        <li><Link to="/capabilities#engagement"><strong>Engagement Models</strong><span>Implementation, Managed Services, Advisory, Co-Dev</span></Link></li>
                      </ul>
                    </div>
                  </div>
                )}

                {openMega === 'solutions' && (
                  <div className="mega-grid">
                    <div className="mega-feature">
                      <span className="eyebrow">Products &amp; Sectors</span>
                      <h4>8 Enterprise Platforms. 6 Core Industries.</h4>
                      <p>
                        Domain-focused platforms driving governance, traceability, digital identity, and institutional efficiency.
                      </p>
                      <Link to="/solutions" className="text-link">Explore Solutions Suite →</Link>
                    </div>
                    <div>
                      <div className="mega-col-title">Product Portfolio</div>
                      <ul className="mega-links">
                        <li><Link to="/solutions#products"><strong>Governance, Identity &amp; M&amp;E</strong><span>GRC, Biometrics, Case Management, RIMS</span></Link></li>
                        <li><Link to="/solutions#products"><strong>Enterprise &amp; Traceability</strong><span>ERP, Asset Management, Tenancy, Traceability</span></Link></li>
                      </ul>
                    </div>
                    <div>
                      <div className="mega-col-title">Industries Served</div>
                      <ul className="mega-links">
                        <li><Link to="/solutions#industries"><strong>Public &amp; Development</strong><span>Government Services, Donor &amp; Humanitarian</span></Link></li>
                        <li><Link to="/solutions#industries"><strong>Enterprise &amp; Industrial</strong><span>BFSI, Manufacturing, Agriculture, Private Sector</span></Link></li>
                      </ul>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) setDrawerOpen(false); }}
          >
            <motion.div
              className="mobile-drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <img src="/renga-logo.png" alt="Renga Technologies" style={{ height: 28 }} />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                  style={{ background: 'none', border: 'none', padding: 6 }}
                >
                  <X size={22} />
                </button>
              </div>
              <div className="mobile-drawer-group">
                <span>Company</span>
                <Link to="/">Home</Link>
                <Link to="/about">Who We Are &amp; Credentials</Link>
                <Link to="/about#presence">Global Presence &amp; Impact</Link>
              </div>
              <div className="mobile-drawer-group">
                <span>Capabilities</span>
                <Link to="/capabilities">Services &amp; Tech Stack</Link>
                <Link to="/capabilities#delivery">Delivery &amp; Engagement</Link>
              </div>
              <div className="mobile-drawer-group">
                <span>Solutions</span>
                <Link to="/solutions#products">Product Portfolio (8)</Link>
                <Link to="/solutions#industries">Industries Served (6)</Link>
              </div>
              <div className="mobile-drawer-group" style={{ borderBottom: 'none' }}>
                <span>Connect</span>
                <Link to="/clients">Clients &amp; Partners</Link>
                <Link to="/contact" className="btn btn-primary" style={{ marginTop: '0.75rem', color: '#fff' }}>
                  Start a Conversation
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
