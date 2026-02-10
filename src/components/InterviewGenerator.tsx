import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Sparkles } from "lucide-react";

const ROLES = ["Frontend Developer", "Backend Developer", "Data Scientist", "Product Manager", "DevOps Engineer"];

const MOCK_QUESTIONS: Record<string, string[]> = {
  "Frontend Developer": [
    "Explain the Virtual DOM and how React uses it.",
    "What is the difference between CSS Grid and Flexbox?",
    "How do you optimize performance in a React application?",
    "Explain the concept of closures in JavaScript.",
    "What are Web Vitals and why do they matter?",
  ],
  "Backend Developer": [
    "Explain RESTful API design principles.",
    "What is the difference between SQL and NoSQL databases?",
    "How do you handle authentication and authorization?",
    "Explain microservices architecture.",
    "What is database indexing and when should you use it?",
  ],
};

["Data Scientist", "Product Manager", "DevOps Engineer"].forEach((r) => {
  MOCK_QUESTIONS[r] = [
    `What are the core responsibilities of a ${r}?`,
    "How do you handle conflicting priorities?",
    "Describe a challenging project and how you solved it.",
    "What tools do you use daily?",
    "How do you stay updated with industry trends?",
  ];
});

const InterviewGenerator = () => {
  const [role, setRole] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);

  const generate = (r: string) => {
    setRole(r);
    setQuestions(MOCK_QUESTIONS[r] || []);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-3">
        <MessageSquare className="w-5 h-5 text-neon" />
        <h2 className="font-display text-lg font-semibold text-foreground">AI Interview Question Generator</h2>
      </div>

      {!role ? (
        <>
          <p className="text-sm text-muted-foreground font-body">Select a role to generate interview questions</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ROLES.map((r) => (
              <motion.button
                key={r}
                onClick={() => generate(r)}
                className="neon-button rounded-lg py-3 font-display text-xs tracking-wider"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {r}
              </motion.button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="text-sm text-muted-foreground font-body">
            Interview questions for <span className="text-neon font-semibold">{role}</span>
          </p>
          <div className="space-y-3">
            {questions.map((q, i) => (
              <motion.div
                key={i}
                className="glass neon-border rounded-lg p-4"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-sm font-body text-foreground">
                  <span className="text-neon font-display mr-2">Q{i + 1}.</span>
                  {q}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={() => generate(role)} className="neon-button rounded-lg px-4 py-2 font-display text-xs tracking-wider flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Regenerate
            </button>
            <button onClick={() => setRole("")} className="neon-button rounded-lg px-4 py-2 font-display text-xs tracking-wider opacity-60">
              Change Role
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default InterviewGenerator;
