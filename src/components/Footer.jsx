import React from 'react';

export default function Footer({ totalItems }) {
  return (
    <footer
      className="mt-24 border-t py-10 px-4 sm:px-6 lg:px-8"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center font-mono font-bold text-xs"
            style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}
          >
            CH
          </div>
          <span className="font-serif text-lg" style={{ color: 'var(--fg)' }}>
            CatalogHub
          </span>
        </div>
        <p className="text-xs font-mono" style={{ color: 'var(--fg-muted)' }}>
          {totalItems} items · 4 categories · Frontend Assignment
        </p>
      </div>
    </footer>
  );
}
