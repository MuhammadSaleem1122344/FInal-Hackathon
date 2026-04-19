import { useMemo, useState } from "react";
import { requests } from "../data/MockData";
import RequestCard from "../components/RequestCard";

export default function Explore() {
  const [category, setCategory] = useState("All");
  const [urgency, setUrgency] = useState("All");
  const [skill, setSkill] = useState("All");
  const [location, setLocation] = useState("All");
  const [query, setQuery] = useState("");

  const filteredRequests = useMemo(() => {
    return requests.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesUrgency = urgency === "All" || item.urgency === urgency;
      const matchesSkill = skill === "All" || item.skills?.includes(skill);
      const matchesLocation = location === "All" || item.location === location;
      const matchesQuery =
        query.trim() === "" ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());

      return (
        matchesCategory &&
        matchesUrgency &&
        matchesSkill &&
        matchesLocation &&
        matchesQuery
      );
    });
  }, [category, urgency, skill, location, query]);

  return (
    <section className="container section explore-page">
      <div className="explore-hero">
        <div>
          <p className="eyebrow">Community feed</p>
          <h2 className="section-title">Explore Feed</h2>
          <p className="explore-subtitle">
            Discover help requests, filter by priority, and jump into the conversations that match your skills.
          </p>
        </div>

        <div className="explore-stats">
          <div className="explore-stat">
            <strong>{filteredRequests.length}</strong>
            <span>Visible requests</span>
          </div>
          <div className="explore-stat">
            <strong>{requests.length}</strong>
            <span>Total requests</span>
          </div>
        </div>
      </div>

      <div className="explore-toolbar glass-card">
        <input
          className="input search-input"
          placeholder="Search requests..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="filter-grid">
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>All</option>
            <option>Frontend</option>
            <option>UI/UX</option>
            <option>JavaScript</option>
            <option>Backend</option>
          </select>

          <select className="input" value={urgency} onChange={(e) => setUrgency(e.target.value)}>
            <option>All</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <select className="input" value={skill} onChange={(e) => setSkill(e.target.value)}>
            <option>All</option>
            <option>React</option>
            <option>CSS</option>
            <option>JavaScript</option>
            <option>Responsive</option>
          </select>

          <select className="input" value={location} onChange={(e) => setLocation(e.target.value)}>
            <option>All</option>
            <option>Karachi</option>
            <option>Lahore</option>
            <option>Islamabad</option>
          </select>
        </div>

        <div className="filter-pills">
          <button className="pill pill-gradient" onClick={() => setCategory("All")}>Reset Category</button>
          <button className="pill pill-gradient" onClick={() => setUrgency("All")}>Reset Urgency</button>
          <button className="pill pill-gradient" onClick={() => setSkill("All")}>Reset Skills</button>
          <button className="pill pill-gradient" onClick={() => setLocation("All")}>Reset Location</button>
        </div>
      </div>

      <div className="feed-layout">
        <aside className="feed-side card">
          <h3>Quick filters</h3>
          <div className="side-list">
            <button className="side-btn" onClick={() => setUrgency("High")}>High urgency</button>
            <button className="side-btn" onClick={() => setCategory("Frontend")}>Frontend</button>
            <button className="side-btn" onClick={() => setCategory("UI/UX")}>UI/UX</button>
            <button className="side-btn" onClick={() => setLocation("Karachi")}>Karachi</button>
          </div>
        </aside>

        <div className="feed-grid">
          {filteredRequests.map((item, index) => (
            <div
              key={item.id}
              className="feed-card-wrap"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <RequestCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}