import { motion } from "framer-motion";
import FloatingParticles from "./FloatingParticles";

export default function AnimatedBackground({ variant }) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {variant === "aurora" && <Aurora />}
      {variant === "candle" && <Candle />}
      {variant === "flower" && <Flower />}

      {/* ✨ PARTICLES */}
      <FloatingParticles />
    </div>
  );
}

/* 🌌 AURORA */
function Aurora() {
  return (
    <motion.div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(120deg, #e0e7ff, #ede9fe, #fae8ff)",
        backgroundSize: "300% 300%",
      }}
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      }}
      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
    />
  );
}

/* 🕯️ CANDLE */
function Candle() {
  return (
    <motion.div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(to top, #fed7aa, #fde68a, #fff7ed)",
      }}
      animate={{ opacity: [0.9, 1, 0.9] }}
      transition={{ duration: 4, repeat: Infinity }}
    />
  );
}

/* 🌸 FLOWER */
function Flower() {
  return (
    <motion.div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(circle, #fff1f2, #ffe4e6, #fecdd3)",
      }}
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 15, repeat: Infinity }}
    />
  );
}
