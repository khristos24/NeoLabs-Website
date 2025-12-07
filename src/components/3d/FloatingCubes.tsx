import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function FloatingCubes() {
  const [cubes, setCubes] = useState<Array<{ x: number; y: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const generatedCubes = Array.from({ length: 8 }, (_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 40 + Math.random() * 60,
      delay: i * 0.2,
    }));
    setCubes(generatedCubes);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {cubes.map((cube, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${cube.x}%`,
            top: `${cube.y}%`,
            width: cube.size,
            height: cube.size,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.2, 1],
            rotateX: [0, 360],
            rotateY: [0, 360],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            delay: cube.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div
            className="w-full h-full bg-gradient-to-br from-[#0055FF]/20 to-[#00C8FF]/20 rounded-lg backdrop-blur-sm border border-[#00C8FF]/30"
            style={{
              transform: 'perspective(1000px) rotateX(45deg) rotateZ(45deg)',
              boxShadow: '0 0 30px rgba(0, 200, 255, 0.3)',
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
