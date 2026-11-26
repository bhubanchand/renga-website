import { type FormEvent, useState } from 'react';
import { CONTACT_INFO } from '../data/rengaData';
import { Reveal } from '../components/Reveal';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="micro-label">Contact Us</span>
          <h1 className="hero-title" style={{ maxWidth: 860 }}>
            Thank <span className="accent-word">You.</span>
          </h1>
          <p className="section-sub">
            We appreciate your time and interest in Renga Technologies. We look forward to exploring how we can work together.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <h2 className="section-heading" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
                Connect with our Nairobi Headquarters.
              </h2>
              <p className="section-sub">
                Reach out directly by phone, email, or visit our offices at Mayfair Suites, Nairobi.
              </p>

              <div className="contact-details">
                <div className="contact-row">
                  <span className="label">Call Us</span>
                  <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phone}</a>
                </div>
                <div className="contact-row">
                  <span className="label">Send Us a Mail</span>
                  <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                </div>
                <div className="contact-row">
                  <span className="label">Head Office Location</span>
                  <p>{CONTACT_INFO.address}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 600 }}>Start a Strategic Conversation</h3>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="fullName">Full Name</label>
                    <input id="fullName" type="text" placeholder="Jane Doe" required />
                  </div>
                  <div className="field">
                    <label htmlFor="orgName">Organization</label>
                    <input id="orgName" type="text" placeholder="Enterprise / Ministry / Agency" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="email">Work Email</label>
                    <input id="email" type="email" placeholder="name@organization.org" required />
                  </div>
                  <div className="field">
                    <label htmlFor="interest">Area of Interest</label>
                    <select id="interest">
                      <option>Product Engineering &amp; Enterprise Solutions</option>
                      <option>Cloud, Infrastructure &amp; Cyber Security</option>
                      <option>Government / Development Digital Platforms</option>
                      <option>Technology Advisory &amp; Managed Services</option>
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="message">Project Overview</label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your scope, timelines, and institutional goals..."
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Submit Inquiry
                </button>
                {submitted && (
                  <div className="form-status" role="status">
                    Thank you for reaching out to Renga Technologies. Our team will respond via {CONTACT_INFO.email} shortly.
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
