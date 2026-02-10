import { motion } from "framer-motion";

const Logo = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => {
  const sizes = { sm: 32, md: 48, lg: 80 };
  const s = sizes[size];

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      style={{ width: s, height: s }}
      whileHover={{ scale: 1.1 }}
    >
      <svg viewBox="0 0 100 100" width={s} height={s}>
        <defs>
          <linearGradient id="neonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(200, 100%, 50%)" />
            <stop offset="100%" stopColor="hsl(200, 100%, 70%)" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <polygon
          points="50,8 90,30 90,70 50,92 10,70 10,30"
          fill="none"
          stroke="url(#neonGrad)"
          strokeWidth="3"
          filter="url(#glow)"
        />
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fill="url(#neonGrad)"
          fontFamily="Orbitron"
          fontWeight="700"
          fontSize="28"
          filter="url(#glow)"
        >
          IX
        </text>
      </svg>
    </motion.div>
  );
};

export default Logo;
