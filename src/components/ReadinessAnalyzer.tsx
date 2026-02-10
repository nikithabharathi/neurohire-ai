import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Upload, Target } from "lucide-react";

const ReadinessAnalyzer = () => {
  const [skills, setSkills] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [analyzed, setAnalyzed] = useState(false);

  const mockResults = [
    { skill: "React.js", current: 75, required: 90 },
    { skill: "TypeScript", current: 60, required: 85 },
    { skill: "Node.js", current: 40, required: 80 },
    { skill: "System Design", current: 20, required: 70 },
    { skill: "DSA", current: 55, required: 85 },
  ];

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (skills.trim() && targetRole.trim()) setAnalyzed(true);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-3">
        <Brain className="w-5 h-5 text-neon" />
        <h2 className="font-display text-lg font-semibold text-foreground">AI Readiness Analyzer</h2>
      </div>

      {!analyzed ? (
        <form onSubmit={handleAnalyze} className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground font-body mb-1 block">Your Skills (comma-separated)</label>
            <input
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="React, JavaScript, Python..."
              className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon transition-all font-body text-sm"
            />
          </div>
          <div>
            <label className="text-sm text-muted-foreground font-body mb-1 block">Target Role</label>
            <input
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="Frontend Developer, Data Scientist..."
              className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon transition-all font-body text-sm"
            />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider flex items-center gap-2">
              <Target className="w-4 h-4" /> Analyze Readiness
            </button>
            <button type="button" className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider flex items-center gap-2 opacity-60">
              <Upload className="w-4 h-4" /> Upload Resume
            </button>
          </div>
        </form>
      ) : (
        <motion.div className="space-y-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-sm text-muted-foreground font-body">
            Readiness for <span className="text-neon font-semibold">{targetRole}</span>
          </p>
          {mockResults.map((r, i) => (
            <motion.div
              key={r.skill}
              className="space-y-1"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex justify-between text-sm font-body">
                <span className="text-foreground">{r.skill}</span>
                <span className="text-muted-foreground">{r.current}% / {r.required}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: r.current >= r.required
                      ? "hsl(140, 70%, 45%)"
                      : `linear-gradient(90deg, hsl(var(--neon)), hsl(var(--neon-glow)))`,
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${r.current}%` }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.8, ease: "easeOut" }}
                />
              </div>
              {r.current < r.required && (
                <p className="text-xs text-neon/70 font-body">Gap: {r.required - r.current}% — Consider taking advanced courses</p>
              )}
            </motion.div>
          ))}
          <button onClick={() => setAnalyzed(false)} className="neon-button rounded-lg px-4 py-2 font-display text-xs tracking-wider mt-4">
            Re-analyze
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ReadinessAnalyzer;
