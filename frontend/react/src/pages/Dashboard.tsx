import { Link } from "react-router-dom";
import { requests, stats } from "../data/MockData";
import StatCard from "../components/Stats";
import RequestCard from "../components/RequestCard";

export default function Dashboard() {
  return (
    <section className="container section dashboard-page">
      <div className="dashboard-hero glass-card">
        <div>
          <p className="eyebrow">Overview</p>
          <h2 className="section-title">Dashboard</h2>
          <p className="dashboard-subtitle">
            Track activity, review requests, and stay on top of your community impact.
          </p>
        </div>

        <div className="dashboard-actions top-actions">
          <Link to="/create-request" className="btn primary">
            Create Request
          </Link>
          <Link to="/explore" className="btn secondary">
            View Explore Feed
          </Link>
          <Link to="/ai-center" className="btn secondary">
            AI Insights
          </Link>
        </div>
      </div>

      <div className="stats-section">
        <div className="stats-header">
          <h3 className="subheading">Performance Stats</h3>
          <span className="pill pill-gradient">Updated just now</span>
        </div>

        <div className="grid-3 stats-grid-dashboard">
          {stats.map((s, index) => (
            <div
              key={s.label}
              className="stat-wrap"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <StatCard {...s} />
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-panels">
        <article className="card panel-card glow-panel">
          <div className="panel-header">
            <h3>Quick actions</h3>
            <span className="pill">Fast access</span>
          </div>

          <div className="action-grid">
            <Link to="/create-request" className="action-card">
              <strong>Post a request</strong>
              <p>Ask the community for help.</p>
            </Link>

            <Link to="/explore" className="action-card">
              <strong>Explore feed</strong>
              <p>Find active requests to solve.</p>
            </Link>

            <Link to="/leaderboard" className="action-card">
              <strong>Leaderboard</strong>
              <p>See top helpers and trust scores.</p>
            </Link>

            <Link to="/profile" className="action-card">
              <strong>Profile</strong>
              <p>Manage skills, badges, and activity.</p>
            </Link>
          </div>
        </article>

        <article className="card panel-card">
          <div className="panel-header">
            <h3>AI insights</h3>
            <span className="pill pill-gradient">Smart suggestions</span>
          </div>

          <div className="ai-insight-box">
            <p className="ai-label">Trending topic</p>
            <strong>React hooks and responsive CSS</strong>
            <p>
              Most requests in your network are about frontend layout issues, component state,
              and clean UI structure.
            </p>
          </div>

          <div className="ai-bars">
            <div className="ai-bar-item">
              <span>Frontend</span>
              <div className="ai-bar"><span style={{ width: "88%" }}></span></div>
            </div>
            <div className="ai-bar-item">
              <span>UI/UX</span>
              <div className="ai-bar"><span style={{ width: "72%" }}></span></div>
            </div>
            <div className="ai-bar-item">
              <span>JavaScript</span>
              <div className="ai-bar"><span style={{ width: "64%" }}></span></div>
            </div>
          </div>
        </article>
      </div>

      <div className="recent-section">
        <div className="stats-header">
          <h3 className="subheading">Recent Requests</h3>
          <Link to="/explore" className="text-link">
            View all →
          </Link>
        </div>

        <div className="grid-2 recent-grid">
          {requests.map((item, index) => (
            <div
              key={item.id}
              className="request-wrap"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <RequestCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}