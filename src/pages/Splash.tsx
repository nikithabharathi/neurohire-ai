import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/Logo";
import ParticleBackground from "@/components/ParticleBackground";

const Splash = () => {
  const navigate = useNavigate();
  const [showName, setShowName] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowName(true), 1000);
    const t2 = setTimeout(() => navigate("/login"), 4500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [navigate]);

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Logo size="lg" />
        </motion.div>

        <AnimatePresence>
          {showName && (
            <motion.h1
              className="font-display text-4xl md:text-6xl font-bold neon-text tracking-wider"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              NEURO HIRE
            </motion.h1>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showName && (
            <motion.p
              className="font-body text-muted-foreground text-lg tracking-widest uppercase"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            >
              AI-Powered Internship Intelligence
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Splash;
