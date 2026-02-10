import { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Send } from "lucide-react";
import { postInternship } from "../api";

const PostInternship = ({ onPosted }: { onPosted: () => void }) => {
  const [submitted, setSubmitted] = useState(false);
  const [spamScore, setSpamScore] = useState<number | null>(null);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    role: "",
    skills: "",
    duration: "",
    location: "",
    stipend: "",
    perks: "", // ✅ NEW
  });

  const update = (key: string, val: string) =>
    setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSpamScore(null);

    if (
      !form.role ||
      !form.skills ||
      !form.duration ||
      !form.location ||
      !form.stipend
    ) {
      setError("Please fill all required fields");
      return;
    }

    try {
      const res = await postInternship({
        title: form.role,
        skills: form.skills,
        duration: form.duration,
        location: form.location,
        stipend: form.stipend.includes("month")
          ? form.stipend
          : `${form.stipend}/month`,
        perks: form.perks, // ✅ SENT TO BACKEND
      });

      if (typeof res.spamScore !== "number") {
        setError("Spam check failed. Try again.");
        return;
      }

      setSpamScore(res.spamScore);

      if (res.spamScore >= 75) {
        setError("Internship looks spammy and cannot be posted.");
        return;
      }

      setSubmitted(true);
      onPosted();
    } catch {
      setError("Server error. Try again.");
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8 space-y-4"
      >
        <div className="w-16 h-16 rounded-full bg-neon/10 mx-auto flex items-center justify-center">
          <PlusCircle className="w-8 h-8 text-neon" />
        </div>
        <h2 className="font-display text-xl font-bold text-foreground">
          Internship Posted!
        </h2>
        <p className="text-muted-foreground text-sm">
          Spam confidence: {spamScore}%
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({
              role: "",
              skills: "",
              duration: "",
              location: "",
              stipend: "",
              perks: "",
            });
            setSpamScore(null);
          }}
          className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider"
        >
          Post Another
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3">
        <PlusCircle className="w-5 h-5 text-neon" />
        <h2 className="font-display text-lg font-semibold text-foreground">
          Post Internship / Job
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { key: "role", label: "Role / Title", placeholder: "e.g. Frontend Developer Intern" },
          { key: "skills", label: "Required Skills", placeholder: "e.g. React, TypeScript" },
          { key: "duration", label: "Duration", placeholder: "e.g. 3 months" },
          { key: "location", label: "Location", placeholder: "e.g. Remote / Mumbai" },
          { key: "stipend", label: "Stipend / Salary", placeholder: "e.g. ₹15,000" },
        ].map((f) => (
          <div key={f.key}>
            <label className="text-sm text-muted-foreground mb-1 block">
              {f.label}
            </label>
            <input
              value={form[f.key as keyof typeof form]}
              onChange={(e) => update(f.key, e.target.value)}
              placeholder={f.placeholder}
              className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground"
            />
          </div>
        ))}

        {/* ✅ OPTIONAL PERKS */}
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">
            Perks (optional)
          </label>
          <input
            value={form.perks}
            onChange={(e) => update("perks", e.target.value)}
            placeholder="e.g. 100% placement guarantee, earn fast, no interview"
            className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground"
          />
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}

        <button
          type="submit"
          className="neon-button rounded-lg px-6 py-2.5 flex items-center gap-2"
        >
          <Send className="w-4 h-4" /> Post Internship
        </button>
      </form>
    </motion.div>
  );
};

export default PostInternship;
