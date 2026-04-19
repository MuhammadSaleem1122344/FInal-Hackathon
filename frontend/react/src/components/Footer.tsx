import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer footer-glass">
      <div className="container footer-inner">
        <div className="footer-brand">
          <h3>Helplytics AI</h3>
          <p>
            Built for smart community support, fast responses, and trusted collaboration.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Platform</h4>
            <Link to="/explore">Explore</Link>
            <Link to="/create-request">Create Request</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>

          <div>
            <h4>Account</h4>
            <Link to="/auth">Sign In</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/leaderboard">Leaderboard</Link>
          </div>

          <div>
            <h4>Support</h4>
            <Link to="/ai-center">AI Center</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy</Link>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} Helplytics AI. Built for smart community support.</p>
        <span className="footer-accent"></span>
      </div>
    </footer>
  );
}
