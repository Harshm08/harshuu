import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative flex items-center w-[52px] h-[28px] rounded-full p-[3px] cursor-pointer border-none outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e3a5f 100%)'
          : 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #fb923c 100%)',
        transition: 'background 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      role="switch"
      aria-checked={!isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Stars/Rays particles */}
      <AnimatePresence mode="wait">
        {isDark ? (
          /* Stars in dark mode */
          <motion.div
            key="stars"
            className="absolute inset-0 pointer-events-none overflow-hidden rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {[
              { top: '4px', left: '28px', size: 2, delay: 0 },
              { top: '8px', left: '35px', size: 1.5, delay: 0.1 },
              { top: '16px', left: '32px', size: 1, delay: 0.2 },
              { top: '6px', left: '40px', size: 1.5, delay: 0.15 },
            ].map((star, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  top: star.top,
                  left: star.left,
                  width: star.size,
                  height: star.size,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0.6, 1],
                  scale: [0, 1, 0.8, 1],
                }}
                transition={{
                  duration: 2,
                  delay: star.delay,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              />
            ))}
          </motion.div>
        ) : (
          /* Sun rays in light mode */
          <motion.div
            key="rays"
            className="absolute inset-0 pointer-events-none overflow-hidden rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {[
              { top: '5px', right: '8px', size: 3, delay: 0 },
              { top: '14px', right: '5px', size: 2, delay: 0.1 },
              { top: '20px', right: '10px', size: 2.5, delay: 0.15 },
            ].map((ray, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  top: ray.top,
                  right: ray.right,
                  width: ray.size,
                  height: ray.size,
                  background: 'rgba(255,255,255,0.7)',
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 2.5,
                  delay: ray.delay,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sliding Knob */}
      <motion.div
        className="relative z-10 flex items-center justify-center rounded-full shadow-lg"
        style={{
          width: 22,
          height: 22,
          background: isDark
            ? 'linear-gradient(145deg, #c4b5fd 0%, #a78bfa 100%)'
            : 'linear-gradient(145deg, #fef3c7 0%, #fde68a 100%)',
          boxShadow: isDark
            ? '0 0 8px rgba(167,139,250,0.4), 0 2px 4px rgba(0,0,0,0.3)'
            : '0 0 10px rgba(251,191,36,0.4), 0 2px 4px rgba(0,0,0,0.15)',
          transition: 'background 0.4s, box-shadow 0.4s',
        }}
        layout
        animate={{
          x: isDark ? 0 : 24,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
          mass: 0.8,
        }}
      >
        {/* Icon morphing */}
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            /* Moon Icon */
            <motion.svg
              key="moon"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ rotate: -90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <path
                d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                fill="#4c1d95"
                stroke="#4c1d95"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          ) : (
            /* Sun Icon */
            <motion.svg
              key="sun"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ rotate: 90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <circle cx="12" cy="12" r="5" fill="#d97706" stroke="#d97706" strokeWidth="2" />
              {/* Sun rays */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 12 + Math.cos(rad) * 8;
                const y1 = 12 + Math.sin(rad) * 8;
                const x2 = 12 + Math.cos(rad) * 10;
                const y2 = 12 + Math.sin(rad) * 10;
                return (
                  <motion.line
                    key={angle}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#d97706"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.1 + angle * 0.0005 }}
                  />
                );
              })}
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Crater details on moon (visible in dark mode) */}
      <AnimatePresence>
        {isDark && (
          <motion.div
            className="absolute pointer-events-none"
            style={{ left: 9, top: 8 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-900/50" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default ThemeToggle;
