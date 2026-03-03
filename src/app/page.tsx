const solutions = [
  {
    title: 'Machine Learning for Industrial Assets',
    text: 'Asset-specific models tuned to variable operating conditions and duty cycles.',
    image: '/images/machine-learning.jpg'
  },
  {
    title: 'Digital Twin + Condition Monitoring',
    text: 'Real-time telemetry integration, anomaly detection, and operational simulation.',
    image: '/images/condition-monitoring.jpg'
  },
  {
    title: 'Inspection, Incident & RCA Automation',
    text: 'Engineering-grade reports, structured incident workflows, and root cause intelligence.',
    image: '/images/root-cause-analysis.jpg'
  },
  {
    title: 'Custom XR Glasses for Training & Inspection',
    text: 'Custom XR glasses for training and inspection work, with sensors, cameras, and infrared modules built to each client’s needs.',
    image: '/images/xr-glasses.jpg'
  },
  {
    title: 'Wearable Field Operations',
    text: 'Smart wearable workflows for inspection, maintenance, and on-site task execution.',
    image: '/images/wearable-1.jpg'
  }
];

const nav = ['Home', 'Solutions', 'Industries', 'Technology', 'Case Studies', 'About', 'Contact'];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <div className="container header-stack">
          <div className="brand">
            <div className="brand-mark">
              <img src="/images/INDUSTRIX_AI_Clear.png" alt="INDUSTRIX AI logo" />
            </div>
            <div className="brand-text">
              <strong>INDUSTRIX AI</strong>
              <p>Industrial Intelligence. Engineered for Reality.</p>
            </div>
          </div>
          <nav>
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}>{item}</a>
            ))}
          </nav>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="hero-overlay" />
        <div className="hero-grid" />
        <img className="hero-bg" src="/images/Gemini_Generated_Image_tgp5t3tgp5t3tgp5.png?v=2" alt="AI smart modeling visualization" />

        <div className="floating-tag tag-a">Digital Twin</div>
        <div className="floating-tag tag-b">Predictive AI</div>
        <div className="floating-tag tag-c">XR Workforce</div>

        <div className="container hero-content">
          <p className="eyebrow">INDUSTRIAL AI PLATFORM</p>
          <h1>AI-Powered Industrial Operations for Safer, Smarter Performance</h1>
          <p>
            INDUSTRIX AI helps industrial teams deploy machine learning, digital twins, condition monitoring,
            XR training, and intelligent reporting to reduce downtime and improve decision quality.
          </p>
          <div className="cta-row">
            <a className="btn primary" href="#contact">Book a Demo</a>
            <a className="btn secondary" href="#contact">Talk to an Engineer</a>
          </div>
        </div>
      </section>

      <section className="metrics container">
        <div><strong>↓ 28%</strong><span>Reduced unplanned downtime</span></div>
        <div><strong>2.5x</strong><span>Faster inspection turnaround</span></div>
        <div><strong>↑ 41%</strong><span>Improved incident response quality</span></div>
        <div><strong>↑ 35%</strong><span>Higher training effectiveness</span></div>
      </section>

      <section id="solutions" className="container section floating-window">
        <div className="floating-window-head">
          <h2>What We Deliver</h2>
          <p>Interactive solution modules tailored for industrial operations.</p>
        </div>
        <div className="grid interactive-grid">
          {solutions.map((s) => (
            <article key={s.title} className="card">
              <img src={s.image} alt={s.title} className="card-image" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="technology" className="container section split">
        <div>
          <h2>Real-Time Visibility, Actionable Intelligence</h2>
          <p>
            Connect your operational data across assets, sites, and teams. Translate signals into practical actions
            through dashboards, twin context, and workflow automation.
          </p>
        </div>
        <img src="/images/power-generation-dashboard.jpg" alt="Power generation dashboard" className="panel" />
      </section>

      <section id="industries" className="container section">
        <h2>Industries</h2>
        <p>Mining · Manufacturing · Energy & Utilities · Heavy Equipment & Infrastructure</p>
      </section>

      <section id="case-studies" className="container section">
        <h2>Case Study Template</h2>
        <ul>
          <li>Client context and operational baseline</li>
          <li>Challenge and risk profile</li>
          <li>Deployed solution stack</li>
          <li>Measured outcomes and KPI movement</li>
          <li>Phase-2 implementation roadmap</li>
        </ul>
      </section>

      <section id="about" className="container section">
        <h2>About INDUSTRIX AI</h2>
        <p>
          We design and deploy practical industrial AI systems with engineering rigor. Our focus is measurable value:
          reliability, safety, and response speed in high-consequence environments.
        </p>
      </section>

      <section id="contact" className="container section contact">
        <h2>Schedule a Technical Consultation</h2>
        <form className="contact-form">
          <input placeholder="Name" />
          <input placeholder="Company" />
          <input placeholder="Role" />
          <input placeholder="Email" type="email" />
          <textarea placeholder="Tell us about your challenge" rows={4} />
          <button className="btn primary" type="button">Submit</button>
        </form>
      </section>
    </main>
  );
}
