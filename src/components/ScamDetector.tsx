import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User, Shield } from "lucide-react";

type Message = {
  role: "user" | "ai";
  text: string;
};

const ScamDetector = () => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Hi 👋 I'm here to help you check whether an internship or job offer is genuine or a scam. Tell me about it.",
    },
  ]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput("");
    setLoading(true);

    setMessages((prev) => [...prev, { role: "user", text: userText }]);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/scam-detect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: "demo-user",
          text: userText,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: data.reply || data.explanation || "Hmm, can you tell me more?",
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "❌ Unable to reach Scam Detection AI. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="flex flex-col h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-3 mb-4">
        <Shield className="w-5 h-5 text-neon" />
        <h2 className="font-display text-lg font-semibold text-foreground">
          Scam Detection AI
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-2 ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.role === "ai" && (
              <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center">
                <Bot className="w-4 h-4 text-neon" />
              </div>
            )}

            <div
              className={`max-w-[80%] rounded-lg px-4 py-2.5 text-sm ${
                msg.role === "user"
                  ? "bg-primary/20"
                  : "bg-secondary"
              }`}
            >
              {msg.text}
            </div>

            {msg.role === "user" && (
              <div className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Describe the internship or ask your doubt..."
          className="flex-1 px-4 py-2.5 rounded-lg bg-secondary/50 border border-border"
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="neon-button rounded-lg px-4"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default ScamDetector;
