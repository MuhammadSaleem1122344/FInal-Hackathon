import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STUDENTS_DATA = [
  { id: 1, name: "Ali Ahmed", pts: 480, score: 98, role: "React Expert", avatar: "AA" },
  { id: 2, name: "Sara Khan", pts: 420, score: 86, role: "UI/UX Designer", avatar: "SK" },
  { id: 3, name: "Hamza Noor", pts: 510, score: 99, role: "Node.js Pro", avatar: "HN" }, // Higher points to test sorting
  { id: 4, name: "Maham Ali", pts: 360, score: 72, role: "CSS Wizard", avatar: "MA" },
  { id: 5, name: "Usman Raza", pts: 340, score: 68, role: "Frontend Dev", avatar: "UR" },
];

export default function Leaderboard() {
  const [filter, setFilter] = useState("all-time");

  // Logic: Advanced sorting and ranking
  const sortedLeaders = useMemo(() => {
    return [...STUDENTS_DATA].sort((a, b) => b.pts - a.pts);
  }, []);

  return (
    <section className="leaderboard-wrap container">
      {/* Dynamic Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="leaderboard-hero-premium"
      >
        <div className="hero-text">
          <span className="badge-ai">Live Rankings</span>
          <h2 className="title-gradient">Global Hall of Fame</h2>
          <p>The elite circle of frontend developers helping the community grow.</p>
        </div>

        <div className="filter-group glass">
          {["weekly", "monthly", "all-time"].map((type) => (
            <button 
              key={type}
              onClick={() => setFilter(type)}
              className={`filter-btn ${filter === type ? "active" : ""}`}
            >
              {type.replace("-", " ")}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Top 3 Podium View */}
      <div className="podium-container">
        {sortedLeaders.slice(0, 3).map((student, index) => (
          <motion.div 
            key={student.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`podium-card rank-${index + 1}`}
          >
            <div className="crown">{index === 0 ? "👑" : index === 1 ? "🥈" : "🥉"}</div>
            <div className="podium-avatar">{student.avatar}</div>
            <h4>{student.name}</h4>
            <span className="pts-tag">{student.pts} Points</span>
          </motion.div>
        ))}
      </div>

      {/* Main List with Framer Motion Layout */}
      <div className="leaderboard-glass-table">
        <div className="table-header">
          <span>Rank</span>
          <span>Student Developer</span>
          <span className="hide-mobile">Skill Level</span>
          <span>Trust Score</span>
        </div>

        <motion.div layout className="table-body">
          <AnimatePresence>
            {sortedLeaders.map((student, index) => (
              <motion.div
                key={student.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.05)" }}
                className="table-row"
              >
                <div className="rank-col">#{index + 1}</div>
                
                <div className="student-col">
                  <div className="mini-avatar">{student.avatar}</div>
                  <div>
                    <p className="name">{student.name}</p>
                    <p className="role">{student.role}</p>
                  </div>
                </div>

                <div className="skill-col hide-mobile">
                  <div className="skill-pill">Senior</div>
                </div>

                <div className="progress-col">
                  <div className="progress-meta">
                    <strong>{student.score}%</strong>
                    <small>{student.pts} pts</small>
                  </div>
                  <div className="progress-bar-bg">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${student.score}%` }}
                      className="progress-fill"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
