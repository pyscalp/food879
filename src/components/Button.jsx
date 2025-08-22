import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * @param {{
 *  children: React.ReactNode;
 *  to?: string;
 *  onClick?: () => void;
 *  className?: string;
 *  type?: 'button' | 'submit' | 'reset';
 * }} props
 */
const Button = ({ children, to, onClick, className = '', type = 'button' }) => {
  const baseClasses = "inline-block px-8 py-3 font-semibold text-center rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";
  const styleClasses = "bg-brand-accent text-brand-dark hover:bg-amber-500 focus:ring-brand-accent";

  const combinedClasses = `${baseClasses} ${styleClasses} ${className}`;

  const buttonContent = (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {buttonContent}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses}>
      {buttonContent}
    </button>
  );
};

export default Button;