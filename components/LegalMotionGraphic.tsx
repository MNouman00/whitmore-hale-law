"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function LegalMotionGraphic() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 16 });
  const sy = useSpring(my, { stiffness: 120, damping: 16 });
  const rotateX = useTransform(sy, [-1, 1], [14, -14]);
  const rotateY = useTransform(sx, [-1, 1], [-14, 14]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ perspective: 900 }}
      className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center select-none"
    >
      {/* Expanding pulse rings — light opacity so they look bright */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border-2 border-[#1f5eff]/30"
          initial={{ width: 110, height: 110, opacity: 0.55 }}
          animate={{
            width: [110, 400],
            height: [110, 400],
            opacity: [0.55, 0.05],
          }}
          transition={{
            duration: 3.8,
            repeat: Infinity,
            delay: i * 1.25,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Outer rotating orbit — transparent blue */}
      <motion.svg
        viewBox="0 0 200 200"
        className="w-64 h-64 absolute"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="100"
          cy="100"
          r="86"
          fill="none"
          stroke="#1f5eff"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="10 8"
        />
        <circle cx="186" cy="100" r="5" fill="#1f5eff" fillOpacity="0.65" />
      </motion.svg>

      {/* Inner counter-rotating orbit — faint */}
      <motion.svg
        viewBox="0 0 200 200"
        className="w-48 h-48 absolute"
        animate={{ rotate: -360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="100"
          cy="100"
          r="70"
          fill="none"
          stroke="#1f5eff"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="3 6"
        />
      </motion.svg>

      {/* 3D bright transparent scales */}
      <motion.svg
        viewBox="0 0 200 200"
        style={{ rotateX, rotateY }}
        className="relative w-52 h-52 z-10"
        fill="none"
      >
        {/* Center pillar */}
        <motion.line
          x1="100"
          y1="40"
          x2="100"
          y2="156"
          stroke="#1f5eff"
          strokeOpacity="0.45"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: "easeInOut" }}
        />

        {/* Base */}
        <motion.line
          x1="62"
          y1="158"
          x2="138"
          y2="158"
          stroke="#1f5eff"
          strokeOpacity="0.45"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        />

        {/* Animated balance beam */}
        <motion.g
          animate={{ rotate: [0, 4, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "100px", originY: "60px" }}
        >
          <line
            x1="40"
            y1="60"
            x2="160"
            y2="60"
            stroke="#1f5eff"
            strokeOpacity="0.5"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Left pan */}
          <line x1="40" y1="60" x2="40" y2="94" stroke="#1f5eff" strokeOpacity="0.4" strokeWidth="3" />
          <path
            d="M18 94 H62 L52 118 H28 Z"
            fill="#1f5eff"
            fillOpacity="0.12"
            stroke="#1f5eff"
            strokeOpacity="0.45"
            strokeWidth="3"
          />

          {/* Right pan */}
          <line x1="160" y1="60" x2="160" y2="94" stroke="#1f5eff" strokeOpacity="0.4" strokeWidth="3" />
          <path
            d="M138 94 H182 L172 118 H148 Z"
            fill="#1f5eff"
            fillOpacity="0.12"
            stroke="#1f5eff"
            strokeOpacity="0.45"
            strokeWidth="3"
          />
        </motion.g>

        {/* Top finial — brighter accent */}
        <motion.circle
          cx="100"
          cy="38"
          r="7"
          fill="#1f5eff"
          fillOpacity="0.55"
          stroke="#1f5eff"
          strokeOpacity="0.65"
          strokeWidth="2"
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating particles */}
        <motion.circle
          cx="30"
          cy="40"
          r="3.5"
          fill="#1f5eff"
          fillOpacity="0.45"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="170"
          cy="130"
          r="3.5"
          fill="#1f5eff"
          fillOpacity="0.45"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>
    </motion.div>
  );
}