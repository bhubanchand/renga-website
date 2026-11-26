import { useState } from 'react';
import { BookOpen, Cpu, GitMerge, Server, ShieldCheck } from 'lucide-react';
import {
  CAPABILITIES,
  CORE_SERVICES,
  DELIVERY_STEPS,
  ENGAGEMENT_MODELS,
  KEY_OUTCOMES,
  TECH_STACK,
} from '../data/rengaData';
import { Reveal } from '../components/Reveal';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  engineering: <Cpu size={22} />,
  integration: <GitMerge size={22} />,
  infrastructure: <Server size={22} />,
  cybersecurity: <ShieldCheck size={22} />,
  capability: <BookOpen size={22} />,
};

export function CapabilitiesPage() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="micro-label">What We Do</span>
          <h1 className="hero-title" style={{ maxWidth: 880 }}>
            Capabilities &amp; <span className="accent-word">Delivery.</span>
          </h1>
          <p className="section-sub">
            End-to-end technology and consulting capabilities to build resilient, efficient, and future-ready enterprises.
          </p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <Reveal className="section-header">
            <span className="micro-label">Core Services</span>
            <h2 className="section-heading">Secure, scalable, and reliable technology solutions.</h2>
          </Reveal>

          <div className="grid-5" style={{ marginBottom: '4.5rem' }}>
            {CORE_SERVICES.map((svc, i) => (
              <Reveal key={svc.id} delay={i * 0.06} className="service-col">
                <div className="service-icon">{SERVICE_ICONS[svc.id]}</div>
                <h3>{svc.title}</h3>
                <p>{svc.description}</p>
              </Reveal>
            ))}
          </div>

          <div className="sub-heading-bar" id="capabilities">Our Capabilities</div>
          <div className="grid-3" style={{ marginBottom: '4rem' }}>
            {CAPABILITIES.map((cap, i) => (
              <Reveal key={cap} delay={i * 0.04} className="cap-row">
                <span>{cap}</span>
                <span className="num">0{i + 1}</span>
              </Reveal>
            ))}
          </div>

          <div className="sub-heading-bar" id="stack">Technology Stack &amp; Expertise</div>
          <div className="grid-6">
            {TECH_STACK.map((tech, i) => (
              <Reveal key={tech} delay={i * 0.04} className="stack-tile">
                {tech}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" id="delivery">
        <div className="container">
          <Reveal className="section-header">
            <span className="micro-label">Delivery &amp; Implementation Approach</span>
            <h2 className="section-heading">A proven, agile, and outcome-driven journey.</h2>
            <p className="section-sub">
              Structured progression from planning and architecture through engineering, deployment, and continuous improvement.
            </p>
          </Reveal>

          <div className="grid-5" style={{ marginBottom: '4rem' }}>
            {DELIVERY_STEPS.map((step, idx) => (
              <div
                key={step.title}
                className={`pipeline-step${activeStep === idx ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveStep(idx)}
              >
                <span className="step-idx">{step.idx}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>

          <div className="sub-heading-bar" id="engagement" style={{ color: 'rgba(255,255,255,0.55)', borderColor: 'rgba(255,255,255,0.12)' }}>
            Our Engagement Model
          </div>
          <div className="grid-4">
            {ENGAGEMENT_MODELS.map((model, i) => (
              <Reveal key={model.title} delay={i * 0.06} className="engagement-item">
                <h4>{model.title}</h4>
                <p>{model.description}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="outcomes-strip">
            {KEY_OUTCOMES.map((outcome) => (
              <span key={outcome}>{outcome}</span>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
