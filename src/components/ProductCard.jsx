import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { slugify } from '../lib/slugify';

export default function ProductCard({ product, index }) {
  const [imgError, setImgError] = useState(false);

  const slug = slugify(product.itemname);
  const firstProp = product.itemprops[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
      layout
    >
      <Link
        to={`/item/${slug}`}
        className="group block card overflow-hidden hover:shadow-xl transition-all duration-300"
        style={{
          '--hover-shadow': '0 20px 60px rgba(0,0,0,0.15)',
        }}
      >
        {/* Image */}
        <div
          className="relative overflow-hidden"
          style={{ height: '200px', background: 'var(--border)' }}
        >
          {!imgError ? (
            <img
              src={product.image}
              alt={product.itemname}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="font-mono text-5xl opacity-20">?</span>
            </div>
          )}

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className="tag">{product.category}</span>
          </div>

          {/* Arrow */}
          <div
            className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-1 group-hover:translate-x-0"
            style={{ background: 'var(--accent)' }}
          >
            <ArrowUpRight size={14} style={{ color: 'var(--accent-fg)' }} />
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3
            className="font-serif text-lg leading-tight mb-1 group-hover:text-opacity-80 transition-colors"
            style={{ color: 'var(--fg)' }}
          >
            {product.itemname}
          </h3>

          {firstProp && (
            <div className="flex items-center gap-2 mt-2">
              <span
                className="text-xs font-mono"
                style={{ color: 'var(--fg-muted)' }}
              >
                {firstProp.label}
              </span>
              <span
                className="text-xs font-medium"
                style={{ color: 'var(--fg)' }}
              >
                {firstProp.value}
              </span>
            </div>
          )}

          {/* Prop dots */}
          <div className="flex gap-1 mt-3">
            {product.itemprops.slice(0, 4).map((_, i) => (
              <div
                key={i}
                className="h-1 rounded-full flex-1"
                style={{ background: i === 0 ? 'var(--accent)' : 'var(--border)' }}
              />
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
