import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection({ totalItems, categories }) {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2"
        >
          <span className="tag">Assignment Project</span>
          <span className="tag">{totalItems} Items</span>
          <span className="tag">{categories.length} Categories</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-serif text-5xl sm:text-7xl leading-tight"
          style={{ color: 'var(--fg)' }}
        >
          The{' '}
          <span
            className="italic"
            style={{ color: 'var(--accent)', WebkitTextStroke: '1px var(--fg)', textShadow: 'none' }}
          >
            Multi&#8209;Category
          </span>
          <br />
          Catalog.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-base sm:text-lg max-w-xl"
          style={{ color: 'var(--fg-muted)' }}
        >
          Browse Cars, Bikes, Phones, and Computers — all rendered dynamically
          from a single JSON source. Filter, search, and explore.
        </motion.p>
      </div>
    </section>
  );
}
