
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface FloatingHeartsProps {
  count: number;
  intensity: number;
}

const FloatingHearts: React.FC<FloatingHeartsProps> = ({ count, intensity }) => {
  const hearts = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 20,
      duration: (15 + Math.random() * 20) / intensity,
      size: 10 + Math.random() * 30,
      opacity: 0.1 + Math.random() * 0.3,
    }));
  }, [count, intensity]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '110vh', x: 0, opacity: 0 }}
          animate={{
            y: '-10vh',
            x: [0, 20, -20, 0],
            opacity: [0, heart.opacity, heart.opacity, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
            x: {
                duration: heart.duration / 3,
                repeat: Infinity,
                ease: "easeInOut"
            }
          }}
          style={{
            position: 'absolute',
            left: heart.left,
            fontSize: heart.size,
          }}
          className="text-rose-400/30 filter blur-[1px]"
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
