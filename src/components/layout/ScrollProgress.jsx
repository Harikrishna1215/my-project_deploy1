import React from 'react';
import { motion, useScroll } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: 'linear-gradient(90deg, #00f3ff, #a855f7, #ec4899)',
        transformOrigin: '0%',
        scaleX: scrollYProgress,
        zIndex: 10001
      }}
    />
  );
}
