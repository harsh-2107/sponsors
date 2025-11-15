// SakuraPetals.tsx
import { motion } from "framer-motion";
import { useMemo } from "react";

interface Petal {
  id: number;
  startX: number;
  startY: number;
  delay: number;
  duration: number;
  size: number;
  depth: number;
  rotation: number;
}

export function SakuraPetals() {
  const petals = useMemo<Petal[]>(() => {
    return Array.from({ length: 100 }, (_, i) => ({
      id: i,
      startX: Math.random() * 100,
      startY: -10 - Math.random() * 20,
      delay: Math.random() * 6,
      duration: 10 + Math.random() * 10,
      size: 14 + Math.random() * 22,
      depth: Math.random(),
      rotation: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {petals.map((petal) => (
        <Petal key={petal.id} {...petal} />
      ))}
    </div>
  );
}

function Petal({ startX, startY, delay, duration, size, depth, rotation }: Petal) {
  // Precompute drift so values stay stable
  const drift1 = startX + (Math.random() - 0.5) * 30;
  const drift2 = startX + (Math.random() - 0.5) * 45;
  const drift3 = startX + (Math.random() - 0.5) * 60;

  const rotateTo = rotation + 150 + Math.random() * 200;

  return (
    <motion.div
      className="absolute"
      initial={{
        x: `${startX}vw`,
        y: `${startY}vh`,
        rotate: rotation,
        opacity: 0,
      }}
      animate={{
        x: [
          `${startX}vw`,
          `${drift1}vw`,
          `${drift2}vw`,
          `${drift3}vw`,
        ],
        y: [`${startY}vh`, "30vh", "70vh", "130vh"],
        rotate: [rotation, rotateTo],
        opacity: [0, 0.8 + depth * 0.2, 0.8 + depth * 0.2, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      <motion.div
        animate={{
          x: ["0%", "15%", "-15%", "0%"],
        }}
        transition={{
          duration: 2 + Math.random() * 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          style={{
            filter: `blur(${(1 - depth) * 0.6}px)`,
          }}
        >
          <path
            d="M12 2C12 2 8 6 8 10C8 12 9.5 14 12 14C14.5 14 16 12 16 10C16 6 12 2 12 2Z"
            fill={`rgba(255, ${150 + depth * 50}, ${180 + depth * 50}, ${
              0.55 + depth * 0.3
            })`}
            stroke={`rgba(255, 220, 230, ${0.25 + depth * 0.3})`}
            strokeWidth="0.6"
          />
          <ellipse
            cx="12"
            cy="10"
            rx="2.2"
            ry="3.2"
            fill={`rgba(255, 230, 240, ${0.6 + depth * 0.25})`}
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}