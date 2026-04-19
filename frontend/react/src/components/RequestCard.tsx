import { Link } from "react-router-dom";
import { useMemo, useState } from "react";

export default function RequestCard({ item }) {
  const [hover, setHover] = useState(false);

  const urgencyClass = useMemo(() => {
    const level = (item.urgency || "").toLowerCase();
    if (level === "high") return "high";
    if (level === "medium") return "medium";
    return "low";
  }, [item.urgency]);

  const skillList = Array.isArray(item.skills)
    ? item.skills
    : String(item.skills || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

  return (
    <article
      className={`card request-card glass-card request-${urgencyClass} ${
        hover ? "hovered" : ""
      }`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="request-glow"></div>

      <div className="request-top">
        <span className="pill pill-gradient">{item.category}</span>
        <span className={`pill urgency-pill ${urgencyClass}`}>{item.urgency}</span>
      </div>

      <h3>{item.title}</h3>
      <p>{item.description}</p>

      <div className="request-meta">
        <span>{item.location}</span>
        <span>{skillList.join(" • ")}</span>
      </div>

      <div className="request-footer">
        <div className="request-tags">
          {skillList.slice(0, 3).map((skill) => (
            <span key={skill} className="tag-chip">
              {skill}
            </span>
          ))}
        </div>

        <Link to={`/request/${item.id}`} className="text-link">
          View detail →
        </Link>
      </div>
    </article>
  );
}