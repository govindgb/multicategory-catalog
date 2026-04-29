import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center"
    >
      <h1 className="font-serif text-8xl" style={{ color: 'var(--fg)' }}>
        404
      </h1>
      <p className="text-lg" style={{ color: 'var(--fg-muted)' }}>
        Page not found.
      </p>
      <Link to="/" className="btn-accent">
        ← Back to Catalog
      </Link>
    </motion.main>
  );
}
