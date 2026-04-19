import { Link } from "react-router-dom";

const stats = [
  { label: "Requests today", value: "128", sub: "18% up from yesterday" },
  { label: "Active helpers", value: "842", sub: "Trusted community members" },
  { label: "Solved rate", value: "91%", sub: "High response success" },
];

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero hero-split container">
        <div className="hero-copy">
          <span className="hero-badge">Helplytics AI</span>
          <h1>Ask for help. Offer help. Build trust.</h1>
          <p>
            A modern community support platform where students and helpers connect
            through smart suggestions, clean workflows, and premium UI.
          </p>

          <div className="hero-actions">
            <Link to="/auth" className="btn primary">Get Started</Link>
            <Link to="/explore" className="btn secondary">Explore Feed</Link>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-mini-card">
            <span>Today</span>
            <strong>128 requests</strong>
            <p>23 solved within 2 hours</p>
          </div>

          <div className="hero-mini-card accent">
            <span>AI insight</span>
            <strong>React + CSS</strong>
            <p>Trending topic in the community</p>
          </div>

          <div className="hero-mini-card">
            <span>Trust score</span>
            <strong>92%</strong>
            <p>Top contributors ranked today</p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Platform overview</p>
            <h2 className="section-title">
              Built for asking, offering, and tracking help
            </h2>
          </div>

          <Link to="/explore" className="text-link">
            Explore feed →
          </Link>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">01</div>
            <h3>Need Help</h3>
            <p>
              Post questions, get matched faster, and receive focused support from
              the community.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">02</div>
            <h3>Can Help</h3>
            <p>
              Share your skills, answer requests, and build trust through meaningful contribution.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">03</div>
            <h3>Track Growth</h3>
            <p>
              Earn badges, grow your trust score, and climb the leaderboard with every solved request.
            </p>
          </article>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Community stats</p>
            <h2 className="section-title">
              Real-time style insights for the platform
            </h2>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((item) => (
            <article key={item.label} className="card stat-card">
              <div className="stat-card-top">
                <span className="stat-dot"></span>
                <span className="stat-label">{item.label}</span>
              </div>
              <strong className="stat-value">{item.value}</strong>
              <p className="stat-sub">{item.sub}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="cta-banner">
          <div>
            <p className="eyebrow">Join the community</p>
            <h2>Start helping or get help in seconds.</h2>
            <p>
              A clean, premium frontend concept designed for learning communities and support networks.
            </p>
          </div>

          <div className="cta-actions">
            <Link to="/auth" className="btn primary">Get Started</Link>
            <Link to="/create-request" className="btn secondary">Create Request</Link>
          </div>
        </div>
      </section>
    </div>
  );
}