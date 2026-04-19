import React, { useEffect, useMemo, useState } from "react";
import { getCategory } from "../utils/aihelper";

const DRAFT_KEY = "helplytics_create_request_draft";
const REQUESTS_KEY = "helplytics_requests";

const initialForm = {
  title: "",
  description: "",
  tags: "",
  category: "None",
  urgency: "Medium",
  location: "",
};

export default function CreateRequest() {
  const [form, setForm] = useState(initialForm);
  const [saved, setSaved] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const draft = localStorage.getItem(DRAFT_KEY);
    if (draft) {
      try {
        setForm({ ...initialForm, ...JSON.parse(draft) });
      } catch {
        localStorage.removeItem(DRAFT_KEY);
      }
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
      setSaved(true);

      const resetTimer = setTimeout(() => setSaved(false), 1000);
      return () => clearTimeout(resetTimer);
    }, 250);

    return () => clearTimeout(timer);
  }, [form]);

  useEffect(() => {
    const desc = form.description.trim();
    if (desc.length > 10) {
      const category = getCategory(desc);
      setForm((prev) =>
        prev.category === category ? prev : { ...prev, category }
      );
    }
  }, [form.description]);

  const suggestedTags = useMemo(() => {
    const text = `${form.title} ${form.description}`.toLowerCase();
    const tags = [];

    if (text.includes("react")) tags.push("React");
    if (text.includes("css") || text.includes("style")) tags.push("CSS");
    if (text.includes("javascript") || text.includes("js")) tags.push("JavaScript");
    if (text.includes("responsive") || text.includes("mobile")) tags.push("Responsive");
    if (text.includes("bug") || text.includes("error")) tags.push("Debugging");
    if (text.includes("api")) tags.push("API");
    if (tags.length === 0) tags.push("General");

    return tags;
  }, [form.title, form.description]);

  const tagsArray = useMemo(() => {
    return form.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }, [form.tags]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRequest = {
      id: Date.now(),
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      urgency: form.urgency,
      location: form.location.trim(),
      skills: tagsArray.length ? tagsArray : suggestedTags,
      createdAt: new Date().toISOString(),
      status: "Open",
    };

    const existing = JSON.parse(localStorage.getItem(REQUESTS_KEY) || "[]");
    localStorage.setItem(REQUESTS_KEY, JSON.stringify([newRequest, ...existing]));
    localStorage.removeItem(DRAFT_KEY);

    setForm(initialForm);
    setSubmitted(true);

    setTimeout(() => setSubmitted(false), 1800);
  };

  return (
    <section className="container section create-page">
      <div className="create-hero glass-card">
        <div>
          <p className="eyebrow">Request studio</p>
          <h2 className="section-title">Create Request</h2>
          <p className="create-subtitle">
            Write a clear request, get AI category help, and save your progress automatically.
          </p>
        </div>

        <div className="create-status">
          <span className="pill pill-gradient">
            {saved ? "Draft saved" : "Auto-save on"}
          </span>
          <span className="pill">{form.category}</span>
          {submitted && <span className="pill success-pill">Published</span>}
        </div>
      </div>

      <div className="create-grid">
        <form className="card form-card glass-card" onSubmit={handleSubmit}>
          <div className="form-section">
            <label className="form-label">Title</label>
            <input
              className="input"
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="e.g. Need help fixing React state bug"
              required
            />
          </div>

          <div className="form-section">
            <label className="form-label">Description</label>
            <textarea
              className="input textarea"
              rows="7"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Type your issue clearly. The AI will suggest a category automatically..."
              required
            />
          </div>

          <div className="row-2">
            <div className="form-section">
              <label className="form-label">Tags</label>
              <input
                className="input"
                value={form.tags}
                onChange={(e) => handleChange("tags", e.target.value)}
                placeholder="React, CSS, JavaScript"
              />
            </div>

            <div className="form-section">
              <label className="form-label">AI Category</label>
              <input className="input" value={form.category} readOnly />
            </div>
          </div>

          <div className="row-2">
            <div className="form-section">
              <label className="form-label">Urgency</label>
              <select
                className="input"
                value={form.urgency}
                onChange={(e) => handleChange("urgency", e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="form-section">
              <label className="form-label">Location</label>
              <input
                className="input"
                value={form.location}
                onChange={(e) => handleChange("location", e.target.value)}
                placeholder="Karachi"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary">
              Publish Request
            </button>

            <button
              type="button"
              className="btn secondary"
              onClick={() => {
                localStorage.removeItem(DRAFT_KEY);
                setForm(initialForm);
              }}
            >
              Clear Draft
            </button>
          </div>
        </form>

        <aside className="card preview-card glass-card">
          <h3>AI Preview</h3>

          <div className="preview-block">
            <span>Auto category</span>
            <strong>{form.category}</strong>
          </div>

          <div className="preview-block">
            <span>Suggested tags</span>
            <div className="badge-list">
              {suggestedTags.map((tag) => (
                <span key={tag} className="pill pill-gradient">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="preview-block">
            <span>Typed tags</span>
            <p>{tagsArray.length ? tagsArray.join(", ") : "No custom tags yet."}</p>
          </div>

          <div className="preview-note">
            <p>
              Keep requests short, specific, and solution-oriented for better responses.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}