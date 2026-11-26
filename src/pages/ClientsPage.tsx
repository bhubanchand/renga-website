import { KEY_CLIENTS, TECH_PARTNERS } from '../data/rengaData';
import { Reveal } from '../components/Reveal';

export function ClientsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="micro-label">Ecosystem &amp; Trust</span>
          <h1 className="hero-title" style={{ maxWidth: 880 }}>
            Our Clients &amp; <span className="accent-word">Partners.</span>
          </h1>
          <p className="section-sub">
            Trusted by leading institutions and global technology partners to deliver impactful, scalable, and secure solutions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-header">
            <span className="micro-label">Key Clients ({KEY_CLIENTS.length})</span>
            <h2 className="section-heading">Public sector, research, and enterprise leaders.</h2>
          </Reveal>

          <Reveal className="logo-wall" style={{ marginBottom: '5rem' }}>
            {KEY_CLIENTS.map((client) => (
              <div className="logo-tile" key={client.name}>
                <img src={client.logo} alt={client.name} loading="lazy" />
                <span>{client.name}</span>
              </div>
            ))}
          </Reveal>

          <Reveal className="section-header">
            <span className="micro-label">Technology Partners ({TECH_PARTNERS.length})</span>
            <h2 className="section-heading">Global OEM, cloud, and cybersecurity alliances.</h2>
          </Reveal>

          <Reveal className="logo-wall">
            {TECH_PARTNERS.map((partner) => (
              <div className="logo-tile" key={partner.name}>
                <img src={partner.logo} alt={partner.name} loading="lazy" />
                <span>{partner.name}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
