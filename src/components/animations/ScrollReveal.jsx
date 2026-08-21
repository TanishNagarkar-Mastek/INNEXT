import React from 'react';
import { motion } from 'framer-motion';

const ScrollReveal = ({ children, delay = 0, y = 40, duration = 0.7, amount = 0.2, className = "" }) => {
  return (
    <motion.div
      className={className}
      style={{ width: '100%' }} /* 🟢 YE FIX HAI */
      initial={{ opacity: 0, y: y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: amount }}
      transition={{ duration: duration, delay: delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;