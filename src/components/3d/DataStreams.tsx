import { motion } from 'framer-motion';

export function DataStreams() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-0.5 h-20 bg-gradient-to-b from-transparent via-[#00C8FF] to-transparent"
          style={{
            left: `${(i * 7) % 100}%`,
          }}
          initial={{ y: -100, opacity: 0 }}
          animate={{
            y: ['0vh', '120vh'],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: i * 0.3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
