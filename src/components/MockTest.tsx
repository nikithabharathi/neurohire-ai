import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Brain, Clock, CheckCircle, XCircle } from "lucide-react";

const DOMAINS = ["Web Development", "AI / ML", "Data Science", "Cybersecurity", "Mobile Dev"];

const QUESTIONS: Record<string, { q: string; options: string[]; answer: number }[]> = {
  "Web Development": [
    { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], answer: 0 },
    { q: "Which CSS property is used for flex layouts?", options: ["display", "position", "float", "grid"], answer: 0 },
    { q: "What is React?", options: ["A database", "A UI library", "A server framework", "An OS"], answer: 1 },
    { q: "Which hook manages state in React?", options: ["useEffect", "useRef", "useState", "useMemo"], answer: 2 },
    { q: "What does API stand for?", options: ["Application Programming Interface", "Applied Program Integration", "App Protocol Interface", "Application Process Integration"], answer: 0 },
  ],
  "AI / ML": [
    { q: "What is supervised learning?", options: ["Learning with labeled data", "Learning without data", "Self-learning AI", "Transfer learning"], answer: 0 },
    { q: "Which is a neural network framework?", options: ["Django", "TensorFlow", "React", "MongoDB"], answer: 1 },
    { q: "What is overfitting?", options: ["Model too simple", "Model memorizes training data", "Model is fast", "Model is large"], answer: 1 },
    { q: "NLP stands for?", options: ["Natural Language Processing", "Neural Logic Programming", "New Learning Protocol", "Natural Logic Processing"], answer: 0 },
    { q: "What is a GAN?", options: ["Graph Attention Network", "Generative Adversarial Network", "General AI Network", "Gradient Analysis Network"], answer: 1 },
  ],
};

// Fill remaining domains with generic questions
["Data Science", "Cybersecurity", "Mobile Dev"].forEach((d) => {
  QUESTIONS[d] = [
    { q: `What is a key skill in ${d}?`, options: ["Problem Solving", "Cooking", "Painting", "Singing"], answer: 0 },
    { q: `Which tool is used in ${d}?`, options: ["MS Paint", "Professional IDE", "Calculator", "Notepad"], answer: 1 },
    { q: "What is version control?", options: ["File backup", "Tracking code changes", "Formatting code", "Testing code"], answer: 1 },
    { q: "What is debugging?", options: ["Writing code", "Finding and fixing errors", "Designing UI", "Deploying apps"], answer: 1 },
    { q: "Why is documentation important?", options: ["It's not", "For code clarity", "For decoration", "For speed"], answer: 1 },
  ];
});

const MockTest = () => {
  const [domain, setDomain] = useState("");
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const [customTime, setCustomTime] = useState(10);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const questions = domain ? QUESTIONS[domain] || [] : [];

  const finishTest = useCallback(() => {
    setFinished(true);
    setStarted(false);
  }, []);

  useEffect(() => {
    if (!started || finished) return;
    if (timeLeft <= 0) { finishTest(); return; }
    const t = setTimeout(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, started, finished, finishTest]);

  const startTest = () => {
    setTimeLeft(customTime * 60);
    setStarted(true);
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
    setAnswers(new Array(questions.length).fill(null));
  };

  const selectAnswer = (idx: number) => {
    setSelected(idx);
    const newAnswers = [...answers];
    newAnswers[currentQ] = idx;
    setAnswers(newAnswers);
  };

  const next = () => {
    if (selected === questions[currentQ].answer) setScore((s) => s + 1);
    if (currentQ < questions.length - 1) {
      setCurrentQ((c) => c + 1);
      setSelected(null);
    } else {
      finishTest();
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  if (finished) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-4 py-8">
        <CheckCircle className="w-16 h-16 text-neon mx-auto" />
        <h2 className="font-display text-2xl font-bold text-foreground">Test Complete!</h2>
        <p className="font-body text-lg text-muted-foreground">
          Score: <span className="neon-text font-bold">{score}/{questions.length}</span>
        </p>
        <p className="text-muted-foreground font-body text-sm">{score >= questions.length * 0.7 ? "Great job! You're well-prepared." : "Keep practicing to improve your skills."}</p>
        <button onClick={() => { setDomain(""); setFinished(false); }} className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider">
          Try Another Domain
        </button>
      </motion.div>
    );
  }

  if (!domain) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex items-center gap-3">
          <Brain className="w-5 h-5 text-neon" />
          <h2 className="font-display text-lg font-semibold text-foreground">Mock Test</h2>
        </div>
        <p className="text-sm text-muted-foreground font-body">Choose a domain to begin</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DOMAINS.map((d) => (
            <motion.button
              key={d}
              onClick={() => setDomain(d)}
              className="neon-button rounded-lg py-4 font-display text-sm tracking-wider"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {d}
            </motion.button>
          ))}
        </div>
      </motion.div>
    );
  }

  if (!started) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <h2 className="font-display text-lg font-semibold text-foreground">{domain} — Mock Test</h2>
        <p className="text-sm text-muted-foreground font-body">{questions.length} questions</p>
        <div>
          <label className="text-sm text-muted-foreground font-body mb-1 block">Time Limit (minutes)</label>
          <input
            type="number"
            min={1}
            max={60}
            value={customTime}
            onChange={(e) => setCustomTime(Number(e.target.value))}
            className="w-32 px-4 py-2 rounded-lg bg-secondary/50 border border-border text-foreground focus:outline-none focus:border-neon transition-all font-body text-sm"
          />
        </div>
        <button onClick={startTest} className="neon-button rounded-lg px-8 py-3 font-display text-sm tracking-wider">
          Start Test
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground font-body">Q {currentQ + 1}/{questions.length}</span>
        <div className="flex items-center gap-2 text-neon font-display text-sm">
          <Clock className="w-4 h-4" />
          {formatTime(timeLeft)}
        </div>
      </div>
      <h3 className="font-display text-base font-medium text-foreground">{questions[currentQ].q}</h3>
      <div className="space-y-2">
        {questions[currentQ].options.map((opt, i) => (
          <motion.button
            key={i}
            onClick={() => selectAnswer(i)}
            className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-body transition-all ${
              selected === i ? "border-neon bg-neon/10 text-foreground" : "border-border bg-secondary/30 text-muted-foreground hover:border-neon/50"
            }`}
            whileTap={{ scale: 0.98 }}
          >
            {opt}
          </motion.button>
        ))}
      </div>
      <button
        onClick={next}
        disabled={selected === null}
        className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider disabled:opacity-30"
      >
        {currentQ < questions.length - 1 ? "Next" : "Finish"}
      </button>
    </motion.div>
  );
};

export default MockTest;
