import { motion } from "framer-motion";

export default function FloatingParticles({ count = 25 }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const size = Math.random() * 8 + 4; // BIGGER so visible
        const left = Math.random() * 100;

        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-red-500" // 🔴 DEBUG COLOR
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              bottom: "-10%",
            }}
            animate={{
              y: ["0%", "-120%"],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}
