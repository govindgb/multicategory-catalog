import React from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'az', label: 'A → Z' },
  { value: 'za', label: 'Z → A' },
];

export default function Controls({ categories, activeCategory, onCategoryChange, sortOrder, onSortChange }) {
  const all = ['All', ...categories];

  return (
    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {all.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background: isActive ? 'var(--accent)' : 'var(--bg-card)',
                  color: isActive ? 'var(--accent-fg)' : 'var(--fg-muted)',
                  border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border)'}`,
                  fontFamily: 'Outfit, sans-serif',
                }}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        {/* Sort control */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} style={{ color: 'var(--fg-muted)' }} />
          <select
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
            className="text-sm rounded-full px-3 py-1.5 outline-none cursor-pointer font-sans"
            style={{
              background: 'var(--bg-card)',
              color: 'var(--fg)',
              border: '1px solid var(--border)',
            }}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
