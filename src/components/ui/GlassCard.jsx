import { motion } from 'framer-motion';

export function GlassCard({
  children,
  className = '',
  hover = true,
  delay = 0,
  as = 'div',
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -4 } : undefined}
      className={`glass-card rounded-2xl ${hover ? 'glass-card-hover' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}
