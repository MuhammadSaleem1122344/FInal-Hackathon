import { motion } from "framer-motion";

export default function StatCard({ label, value, sub, icon, trend }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      viewport={{ once: true }}
      className="stat-card-premium"
    >
      <div className="stat-glow" />
      
      <div className="stat-header">
        <span className="stat-label">{label}</span>
        {icon && <div className="stat-icon-box">{icon}</div>}
      </div>

      <div className="stat-body">
        <motion.strong 
          initial={{ scale: 0.5 }}
          whileInView={{ scale: 1 }}
          className="stat-value"
        >
          {value}
        </motion.strong>
        
        {trend && (
          <span className={`stat-trend ${trend > 0 ? 'up' : 'down'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>

      <p className="stat-subtext">{sub}</p>
      
      {/* Decorative Progress Bar */}
      <div className="stat-progress-bg">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "70%" }} 
          transition={{ duration: 1, delay: 0.5 }}
          className="stat-progress-bar"
        />
      </div>
    </motion.div>
  );
}
