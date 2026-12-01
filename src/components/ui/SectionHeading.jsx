import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl mb-12 ${alignment}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-mono font-medium tracking-wider uppercase rounded-full bg-[#2563EB]/10 text-[#60A5FA] border border-[#2563EB]/25">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
