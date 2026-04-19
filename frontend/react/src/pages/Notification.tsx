import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// Mock AI generating dynamic responses
const initialNotifications = [
  { id: 1, type: "skill", text: "Hey! A new React request just landed. Matches your skills perfectly.", time: "2m ago", icon: "🚀" },
  { id: 2, type: "success", text: "Awesome work! Your help was marked as 'Elite Level' by Sarah.", time: "1h ago", icon: "💎" },
  { id: 3, type: "status", text: "Task update: The 'Python Debugging' request is now solved.", time: "3h ago", icon: "✅" },
];

export default function Notifications() {
  const [items, setItems] = useState(initialNotifications);

  const dismiss = (id) => setItems(items.filter((item) => item.id !== id));

  return (
    <section className="container notification-section">
      <div className="section-header">
        <h2 className="section-title text-gradient">AI Activity Feed</h2>
        <span className="ai-badge">Live Intelligence</span>
      </div>

      <div className="notification-stack">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9, transition: { duration: 0.2 } }}
              whileHover={{ scale: 1.02 }}
              className={`noti-card glass ${item.type}`}
            >
              <div className="noti-icon">{item.icon}</div>
              
              <div className="noti-content">
                <div className="noti-ai-meta">
                  <span className="ai-name">Helplytics AI</span>
                  <span className="noti-time">{item.time}</span>
                </div>
                <p className="noti-text">{item.text}</p>
                <div className="noti-actions">
                  <button className="btn-mini-primary">View Request</button>
                  <button onClick={() => dismiss(item.id)} className="btn-mini-ghost">Dismiss</button>
                </div>
              </div>

              {/* Decorative side glow */}
              <div className="side-glow" />
            </motion.div>
          ))}
        </AnimatePresence>

        {items.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="empty-state">
            <p>All caught up! The AI is monitoring for new matches... ✨</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
