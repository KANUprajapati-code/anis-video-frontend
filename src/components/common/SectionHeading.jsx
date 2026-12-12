import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  as = 'h2',
  className = '',
}) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';
  const HeadingTag = as;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className={`flex flex-col max-w-3xl ${alignment} ${className}`}
    >
      {eyebrow ? (
        <div className="flex items-center gap-3 mb-3">
          <span className="h-[1px] w-7 bg-[#D4B46A]/60" />
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4B46A] font-medium">
            {eyebrow}
          </span>
          {align === 'center' && <span className="h-[1px] w-7 bg-[#D4B46A]/60" />}
        </div>
      ) : null}

      <HeadingTag className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F7F3E8] leading-[1.15]">
        {title}
      </HeadingTag>

      {subtitle ? (
        <p className="mt-4 text-sm sm:text-base text-[#B6B0A5] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
