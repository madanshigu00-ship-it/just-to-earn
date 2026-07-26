import { motion } from "framer-motion";

const particleCount = 40;
const particleData = Array.from({ length: particleCount }, () => {
  const size = Math.floor(Math.random() * 18) + 20;
  const opacity = Number((Math.random() * 0.12 + 0.08).toFixed(3));
  return {
    left: `${Math.floor(Math.random() * 95)}%`,
    bottom: `${Math.floor(Math.random() * 110)}%`,
    size,
    opacity,
    delay: Number((Math.random() * 10).toFixed(2)),
    duration: Number((Math.random() * 18 + 18).toFixed(2)),
    glow: `0 0 ${Math.max(18, size * 0.8)}px rgba(178, 255, 136, 0.22), 0 0 ${Math.max(28, size)}px rgba(252, 211, 77, 0.16)`,
  };
});

export function ParticleLayer() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.16),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.10),transparent_20%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,30,0.16),rgba(5,5,5,0.72))]" />
      {particleData.map((particle, index) => (
        <motion.div
          key={index}
          initial={{ y: 0, opacity: particle.opacity }}
          animate={{ y: -200, opacity: particle.opacity }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            delay: particle.delay,
          }}
          style={{
            left: particle.left,
            bottom: particle.bottom,
            fontSize: particle.size,
            opacity: particle.opacity,
            textShadow: particle.glow,
            color: "rgba(238, 255, 180, 0.95)",
            willChange: "transform, opacity",
          }}
          className="absolute select-none text-[1.1rem] leading-none"
        >
          <span className="block">$</span>
        </motion.div>
      ))}
    </div>
  );
}
