import { Link } from "react-router-dom";

export default function Profile() {
  const user = {
    name: "Muhammad Saleem",
    role: "Frontend Developer",
    location: "Karachi, Pakistan",
    bio: "Frontend developer and active helper building a strong support network.",
    initials: "MS",
    trustScore: 92,
    contributions: 24,
    solvedImpact: 18,
  };

  const skills = ["React", "CSS", "JavaScript", "Responsive UI", "Problem Solving"];
  const badges = ["Top Helper", "Fast Responder", "Community Star", "Trusted Mentor"];

  const requests = [
    {
      title: "Helped with React hooks issue",
      status: "Solved",
      time: "2h ago",
    },
    {
      title: "Reviewed CSS dashboard layout",
      status: "Helpful",
      time: "Today",
    },
    {
      title: "Answered JavaScript sorting query",
      status: "Top Reply",
      time: "Yesterday",
    },
  ];

  return (
    <section className="container section profile-page">
      <div className="profile-hero">
        <div className="profile-avatar-wrap">
          <div className="profile-avatar">{user.initials}</div>
          <div className="profile-avatar-ring"></div>
        </div>

        <div className="profile-copy">
          <p className="eyebrow">Community member</p>
          <h2 className="section-title">{user.name}</h2>
          <p className="profile-role">{user.role}</p>
          <p className="profile-location">{user.location}</p>
          <p className="profile-subtitle">{user.bio}</p>

          <div className="profile-actions">
            <Link to="/create-request" className="btn primary">
              Create Request
            </Link>
            <Link to="/leaderboard" className="btn secondary">
              View Leaderboard
            </Link>
          </div>
        </div>
      </div>

      <div className="profile-grid">
        <article className="card profile-stat-card trust-card">
          <span className="mini-label">Trust score</span>
          <strong>{user.trustScore}%</strong>
          <div className="trust-meter">
            <span style={{ width: `${user.trustScore}%` }}></span>
          </div>
          <p>High reliability across community interactions.</p>
        </article>

        <article className="card profile-stat-card">
          <span className="mini-label">Contributions</span>
          <strong>{user.contributions}</strong>
          <p>Requests answered and helpful responses added.</p>
        </article>

        <article className="card profile-stat-card">
          <span className="mini-label">Solved impact</span>
          <strong>{user.solvedImpact}</strong>
          <p>Questions marked solved due to your support.</p>
        </article>
      </div>

      <div className="profile-main-grid">
        <article className="card profile-panel glass-card">
          <div className="panel-header">
            <h3>Skills</h3>
            <span className="pill">Updated today</span>
          </div>

          <div className="badge-list">
            {skills.map((skill) => (
              <span key={skill} className="pill pill-gradient">
                {skill}
              </span>
            ))}
          </div>

          <div className="profile-divider"></div>

          <div className="panel-header">
            <h3>Badges</h3>
          </div>

          <div className="badge-grid">
            {badges.map((badge) => (
              <div key={badge} className="badge-card">
                <span className="badge-glow"></span>
                <strong>{badge}</strong>
                <p>Earned through consistent helpful activity.</p>
              </div>
            ))}
          </div>
        </article>

        <article className="card profile-panel glass-card">
          <div className="panel-header">
            <h3>Recent requests</h3>
            <Link to="/explore" className="text-link">
              View all →
            </Link>
          </div>

          <div className="request-feed">
            {requests.map((req) => (
              <div key={req.title} className="request-item">
                <div>
                  <h4>{req.title}</h4>
                  <p>{req.time}</p>
                </div>
                <span className="pill">{req.status}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}