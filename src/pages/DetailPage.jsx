import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Tag } from 'lucide-react';
import products from '../data/products.json';
import { findBySlug, slugify } from '../lib/slugify';

export default function DetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = findBySlug(products, slug);
  const [imgError, setImgError] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <p className="font-serif text-5xl" style={{ color: 'var(--fg)' }}>
          404
        </p>
        <p style={{ color: 'var(--fg-muted)' }}>Item not found.</p>
        <Link to="/" className="btn-accent">← Back to Catalog</Link>
      </div>
    );
  }

  // Related items in same category
  const related = products
    .filter((p) => p.category === product.category && p.itemname !== product.itemname)
    .slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      {/* Back button */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.05 }}
        className="mb-8"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm transition-colors group"
          style={{ color: 'var(--fg-muted)' }}
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back
        </button>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16"
      >
        {/* Image */}
        <motion.div variants={itemVariants} className="relative">
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              aspectRatio: '4/3',
            }}
          >
            {!imgError ? (
              <img
                src={product.image}
                alt={product.itemname}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-mono text-7xl opacity-10">?</span>
              </div>
            )}
          </div>

          {/* Floating category badge */}
          <div className="absolute -bottom-4 left-6">
            <div
              className="flex items-center gap-1.5 px-4 py-2 rounded-full shadow-lg"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
              }}
            >
              <Tag size={12} style={{ color: 'var(--accent)' }} />
              <span className="font-mono text-xs font-medium" style={{ color: 'var(--fg)' }}>
                {product.category}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Details */}
        <motion.div variants={itemVariants} className="pt-2">
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl leading-tight mb-6"
            style={{ color: 'var(--fg)' }}
          >
            {product.itemname}
          </motion.h1>

          {/* Specs grid */}
          <motion.div variants={itemVariants} className="mb-8">
            <p
              className="text-xs font-mono uppercase tracking-widest mb-4"
              style={{ color: 'var(--fg-muted)' }}
            >
              Specifications
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.itemprops.map((prop, i) => (
                <motion.div
                  key={prop.label}
                  variants={itemVariants}
                  className="p-4 rounded-xl"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <p
                    className="text-xs font-mono mb-1"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {prop.label}
                  </p>
                  <p
                    className="font-semibold text-base"
                    style={{ color: 'var(--fg)' }}
                  >
                    {prop.value}
                  </p>
                  {i === 0 && (
                    <div
                      className="w-8 h-0.5 mt-2 rounded-full"
                      style={{ background: 'var(--accent)' }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Prop count stat */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-4 py-3 rounded-xl"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
          >
            <span
              className="font-serif text-3xl"
              style={{ color: 'var(--accent)' }}
            >
              {product.itemprops.length}
            </span>
            <span className="text-sm" style={{ color: 'var(--fg-muted)' }}>
              listed specifications
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Related items */}
      {related.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-serif text-2xl" style={{ color: 'var(--fg)' }}>
              More {product.category}
            </h2>
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.itemname}
                to={`/item/${slugify(rel.itemname)}`}
                className="group card overflow-hidden transition-all duration-300 hover:shadow-lg"
              >
                <div
                  className="overflow-hidden"
                  style={{ height: 160, background: 'var(--border)' }}
                >
                  <img
                    src={rel.image}
                    alt={rel.itemname}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
                <div className="p-3">
                  <p
                    className="font-serif text-base"
                    style={{ color: 'var(--fg)' }}
                  >
                    {rel.itemname}
                  </p>
                  {rel.itemprops[0] && (
                    <p
                      className="text-xs mt-1 font-mono"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {rel.itemprops[0].label}: {rel.itemprops[0].value}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </motion.section>
      )}
    </motion.main>
  );
}
