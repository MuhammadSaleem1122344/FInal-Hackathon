import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="badge">AI-powered community support</span>
        <h1>Ask for help. Offer help. Grow together.</h1>
        <p>
          Helplytics AI connects learners, mentors, and helpers through a clean,
          modern platform with smart suggestions and community tracking.
        </p>
        <div className="hero-actions">
          <Link to="/signup" className="btn primary">Get Started</Link>
          <Link to="/explore" className="btn secondary">Explore Feed</Link>
        </div>
      </div>
    </section>
  );
}