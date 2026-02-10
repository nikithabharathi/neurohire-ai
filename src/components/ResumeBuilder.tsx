import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Sparkles, Download } from "lucide-react";

const ResumeBuilder = () => {
  const [input, setInput] = useState("");
  const [generated, setGenerated] = useState(false);

  const sampleResume = `JOHN DOE
Full Stack Developer

SUMMARY
Highly motivated software developer with expertise in modern web technologies. Proven ability to deliver scalable, maintainable applications. Strong problem-solving skills with a passion for clean code and user-centric design.

SKILLS
• React.js, TypeScript, Node.js, Python
• REST APIs, GraphQL, PostgreSQL, MongoDB
• Git, Docker, CI/CD, AWS
• Agile methodologies, Team Leadership

EXPERIENCE
Software Development Intern — TechCorp Inc.
June 2024 – Present
• Developed responsive web applications using React and TypeScript
• Implemented RESTful APIs serving 10K+ daily requests
• Reduced page load time by 40% through optimization

EDUCATION
B.Tech Computer Science — State University
2021 – 2025 | GPA: 3.8/4.0

CERTIFICATIONS
• AWS Cloud Practitioner
• Google Data Analytics Professional`;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-3">
        <FileText className="w-5 h-5 text-neon" />
        <h2 className="font-display text-lg font-semibold text-foreground">Resume Analyzer & Generator</h2>
      </div>

      {!generated ? (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground font-body">Paste your resume content and our AI will rewrite it professionally with ATS-friendly formatting.</p>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your current resume content here..."
            rows={8}
            className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon transition-all font-body text-sm resize-none"
          />
          <button
            onClick={() => input.trim() && setGenerated(true)}
            className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" /> Generate Professional Resume
          </button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="glass neon-border rounded-xl p-6">
            <pre className="whitespace-pre-wrap text-sm font-body text-foreground leading-relaxed">{sampleResume}</pre>
          </div>
          <div className="flex gap-3">
            <button className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider flex items-center gap-2">
              <Download className="w-4 h-4" /> Download PDF
            </button>
            <button onClick={() => setGenerated(false)} className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider opacity-60">
              Edit Again
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ResumeBuilder;
