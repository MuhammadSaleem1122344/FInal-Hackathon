import { useParams } from "react-router-dom";
import { requests } from "../data/MockData";

export default function RequestDetail() {
  const { id } = useParams();
  const item = requests.find((r) => String(r.id) === String(id)) || requests[0];

  return (
    <section className="container section">
      <h2 className="section-title">Request Detail</h2>
      <div className="grid-2">
        <div className="card">
          <span className="pill">{item.category}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <div className="action-row">
            <button className="btn primary">I can help</button>
            <button className="btn secondary">Mark as solved</button>
          </div>
        </div>
        <div className="card">
          <h3>AI Summary</h3>
          <p>This request needs concise help in {item.category.toLowerCase()} with priority {item.urgency}.</p>
          <h3 style={{ marginTop: "1rem" }}>Helper List</h3>
          <p>Ali Ahmed, Sara Khan, Hamza Noor</p>
        </div>
      </div>
    </section>
  );
}