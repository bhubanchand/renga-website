import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../data/rengaData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <span className="footer-brand">RENGA TECHNOLOGIES</span>
            <p style={{ fontSize: '0.88rem', maxWidth: 300, lineHeight: 1.65 }}>
              Engineering Intelligence. Enabling Transformation. Global Products. Enterprise Solutions. Digital Innovation.
            </p>
          </div>
          <div className="footer-col">
            <h5>Company</h5>
            <ul>
              <li><Link to="/about">Who We Are</Link></li>
              <li><Link to="/about#credentials">Certifications &amp; ICTA</Link></li>
              <li><Link to="/about#presence">Global Presence</Link></li>
              <li><Link to="/clients">Clients &amp; Partners</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Solutions</h5>
            <ul>
              <li><Link to="/capabilities">Capabilities &amp; Services</Link></li>
              <li><Link to="/solutions#products">Product Portfolio</Link></li>
              <li><Link to="/solutions#industries">Industries Served</Link></li>
              <li><Link to="/capabilities#delivery">Delivery Approach</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Head Office</h5>
            <ul>
              <li>Mayfair Suites, Parklands Rd</li>
              <li>Nairobi, Kenya</li>
              <li><a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phone}</a></li>
              <li><a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Renga Technologies. All rights reserved.</span>
          <span>ISO 9001 • ISO/IEC 27001 • ISO/IEC 20000 • CMMI Level 3 • ISO 14001</span>
        </div>
      </div>
    </footer>
  );
}
