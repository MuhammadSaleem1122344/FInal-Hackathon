import { useEffect, useMemo, useState } from "react";
import { getSuggestion } from "../utils/aihelper";

const TOPICS = [
  "Need help with responsive CSS and React routing",
  "Fixing JavaScript state and props issues",
  "Building a modern dashboard layout in React",
  "Adding dark mode and animations to UI",
  "Creating form validation and localStorage draft save",
  "Improving mobile responsive navigation and cards",
];

const categoryThemes = {
  UI: "linear-gradient(135deg, rgba(109,124,255,0.22), rgba(141,92,255,0.14))",
  React: "linear-gradient(135deg, rgba(56,189,248,0.22), rgba(99,102,241,0.14))",
  CSS: "linear-gradient(135deg, rgba(34,197,94,0.18), rgba(16,185,129,0.12))",
  JavaScript: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(249,115,22,0.12))",
  Default: "linear-gradient(135deg, rgba(109,124,255,0.18), rgba(17,28,49,0.92))",
};

export default function AICenter() {
  const [index, setIndex] = useState(0);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setPulse(true);
      setIndex((prev) => (prev + 1) % TOPICS.length);
      setTimeout(() => setPulse(false), 300);
    }, 4500);

    return () => clearInterval(t);
  }, []);

  const topic = TOPICS[index];
  const result = useMemo(() => getSuggestion(topic), [topic]);

  const themeBg =
    categoryThemes[result.category] ||
    categoryThemes[result.category?.split(" ")[0]] ||
    categoryThemes.Default;

  const insights = [
    { label: "Active topic", value: topic },
    { label: "Suggested category", value: result.category || "General" },
    { label: "Suggested tags", value: result.tags || "None" },
  ];

  const tips = [
    "Use one clear problem statement.",
    "Add context, stack, and expected result.",
    "Keep the request short and actionable.",
    "Mention device, browser, or route if relevant.",
  ];

  return (
    <section className="container section ai-page">
      <div className="ai-hero glass-card">
        <div>
          <p className="eyebrow">Smart assistant</p>
          <h2 className="section-title">AI Center</h2>
          <p className="ai-subtitle">
            Dynamic suggestions rotate automatically and adapt to common community support topics.
          </p>
        </div>

        <span className="pill pill-gradient">Live AI rotation</span>
      </div>

      <div className="ai-grid">
        <article
          className={`card ai-main-card glass-card ${pulse ? "ai-pulse" : ""}`}
          style={{ background: themeBg }}
        >
          <div className="ai-main-top">
            <div className="ai-badge">
              <span className="ai-dot"></span>
              <span>AI is analyzing</span>
            </div>
            <span className="pill">{result.category || "General"}</span>
          </div>

          <h3 className="ai-topic">{topic}</h3>
          <p className="ai-desc">
            The system is reading the topic, matching intent, and generating a helpful response direction.
          </p>

          <div className="ai-meter">
            <span style={{ width: "84%" }}></span>
          </div>

          <div className="ai-insight-grid">
            {insights.map((item) => (
              <div key={item.label} className="ai-insight-card">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </article>

        <aside className="ai-side">
          <article className="card ai-panel glass-card">
            <h3>Response Suggestions</h3>
            <div className="ai-tip-list">
              {tips.map((tip, index) => (
                <div key={tip} className="ai-tip">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{tip}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="card ai-panel glass-card">
            <h3>Recommended tags</h3>
            <div className="badge-list">
              {String(result.tags || "")
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean)
                .map((tag) => (
                  <span key={tag} className="pill pill-gradient">
                    {tag}
                  </span>
                ))}
            </div>
          </article>
        </aside>
      </div>

      <div className="ai-footer-banner">
        <p>
          AI Center keeps rotating topics so users always get fresh, contextual guidance.
        </p>
      </div>
    </section>
  );
}