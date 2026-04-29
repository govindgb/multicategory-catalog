import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Search, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export default function Navbar({ onSearch, searchQuery }) {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = (e) => {
    onSearch && onSearch(e.target.value);
  };

  const clearSearch = () => {
    onSearch && onSearch('');
    setSearchOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-md border-b'
          : 'bg-transparent'
      }`}
      style={{
        backgroundColor: scrolled ? 'var(--bg-card)' : 'transparent',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-sm"
              style={{ background: 'var(--accent)', color: 'var(--accent-fg)' }}
            >
              CH
            </div>
            <span className="font-serif text-xl" style={{ color: 'var(--fg)' }}>
              CatalogHub
            </span>
          </Link>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Search (home only) */}
            {isHome && (
              <AnimatePresence mode="wait">
                {searchOpen ? (
                  <motion.div
                    key="search-input"
                    initial={{ width: 40, opacity: 0 }}
                    animate={{ width: 220, opacity: 1 }}
                    exit={{ width: 40, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center rounded-full px-3 py-1.5 gap-2"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                  >
                    <Search size={14} style={{ color: 'var(--fg-muted)' }} />
                    <input
                      autoFocus
                      type="text"
                      placeholder="Search items..."
                      value={searchQuery}
                      onChange={handleSearchChange}
                      className="bg-transparent outline-none text-sm flex-1 font-sans"
                      style={{ color: 'var(--fg)' }}
                    />
                    <button onClick={clearSearch}>
                      <X size={14} style={{ color: 'var(--fg-muted)' }} />
                    </button>
                  </motion.div>
                ) : (
                  <motion.button
                    key="search-icon"
                    onClick={() => setSearchOpen(true)}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Search size={16} style={{ color: 'var(--fg-muted)' }} />
                  </motion.button>
                )}
              </AnimatePresence>
            )}

            {/* Theme toggle */}
            <motion.button
              onClick={toggle}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={16} style={{ color: 'var(--accent)' }} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={16} style={{ color: 'var(--fg-muted)' }} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
