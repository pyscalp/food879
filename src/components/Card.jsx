import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {{
 *  children: React.ReactNode;
 *  className?: string;
 * }} props
 */
const Card = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`bg-white rounded-lg shadow-lg overflow-hidden p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;