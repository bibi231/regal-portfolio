// src/layout/Sidebar.jsx
// Premium sidebar navigation with elegant styling
import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHome, FaUser, FaBriefcase, FaGavel, FaUsers, FaEnvelope, FaBars, FaTimes, FaLinkedin, FaTwitter, FaPhone } from 'react-icons/fa';

const navLinks = [
  { path: '/', label: 'Home', icon: FaHome },
  { path: '/about', label: 'About', icon: FaUser },
  { path: '/practice-areas', label: 'Practice Areas', icon: FaBriefcase },
  { path: '/cases', label: 'Notable Cases', icon: FaGavel },
  { path: '/team', label: 'Our Team', icon: FaUsers },
  { path: '/contact', label: 'Contact', icon: FaEnvelope },
];

export default function Sidebar({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[var(--dark-900)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col justify-between py-10 px-8 border-r border-[var(--gold-500)]/30 bg-[var(--dark-800)] fixed left-0 top-0 h-screen z-40">
        {/* Logo Section */}
        <div>
          <Link to="/" className="block mb-12">
            <h1
              className="text-2xl font-bold text-[var(--gold-400)] tracking-wide"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              JK Gadzama
            </h1>
            <p className="text-xs text-[var(--cream)] opacity-60 mt-1 tracking-widest uppercase">
              Senior Advocate of Nigeria
            </p>
          </Link>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            {navLinks.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${isActive
                    ? 'bg-[var(--gold-400)]/10 text-[var(--gold-400)] border-l-2 border-[var(--gold-400)]'
                    : 'text-[var(--cream)] opacity-80 hover:opacity-100 hover:bg-[var(--dark-700)] hover:pl-6'
                  }`
                }
              >
                <link.icon className="text-lg" />
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Footer Section */}
        <div>
          {/* Social Links */}
          <div className="flex items-center gap-4 mb-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-[var(--dark-700)] flex items-center justify-center text-[var(--cream)] opacity-60 hover:opacity-100 hover:bg-[var(--gold-400)] hover:text-[var(--dark-900)] transition-all"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-[var(--dark-700)] flex items-center justify-center text-[var(--cream)] opacity-60 hover:opacity-100 hover:bg-[var(--gold-400)] hover:text-[var(--dark-900)] transition-all"
            >
              <FaTwitter />
            </a>
            <a
              href="tel:+2348001234567"
              className="w-10 h-10 rounded-lg bg-[var(--dark-700)] flex items-center justify-center text-[var(--cream)] opacity-60 hover:opacity-100 hover:bg-[var(--gold-400)] hover:text-[var(--dark-900)] transition-all"
            >
              <FaPhone />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-[var(--cream)] opacity-40">
            © {new Date().getFullYear()} JK Gadzama & Associates.
            <br />All rights reserved.
          </p>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[var(--dark-800)] border-b border-[var(--gold-500)]/30 flex items-center justify-between px-6 z-50">
        <Link to="/">
          <h1
            className="text-xl font-bold text-[var(--gold-400)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            JK Gadzama
          </h1>
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-10 h-10 rounded-lg bg-[var(--dark-700)] flex items-center justify-center text-[var(--gold-400)]"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Mobile Sidebar */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-0 top-0 w-72 h-screen bg-[var(--dark-800)] border-r border-[var(--gold-500)]/30 z-50 flex flex-col py-10 px-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[var(--dark-700)] flex items-center justify-center text-[var(--cream)]"
              >
                <FaTimes />
              </button>

              {/* Logo */}
              <Link to="/" onClick={() => setIsOpen(false)} className="block mb-12">
                <h1
                  className="text-2xl font-bold text-[var(--gold-400)] tracking-wide"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  JK Gadzama
                </h1>
                <p className="text-xs text-[var(--cream)] opacity-60 mt-1 tracking-widest uppercase">
                  Senior Advocate of Nigeria
                </p>
              </Link>

              {/* Navigation */}
              <nav className="flex flex-col gap-2 flex-1">
                {navLinks.map(link => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-4 px-4 py-3 rounded-lg text-base font-medium transition-all ${isActive
                        ? 'bg-[var(--gold-400)]/10 text-[var(--gold-400)]'
                        : 'text-[var(--cream)] opacity-80 hover:opacity-100 hover:bg-[var(--dark-700)]'
                      }`
                    }
                  >
                    <link.icon className="text-lg" />
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              {/* Footer */}
              <p className="text-xs text-[var(--cream)] opacity-40 mt-auto">
                © {new Date().getFullYear()} JK Gadzama & Associates.
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 pt-16 lg:pt-0">
        {children}
      </main>
    </div>
  );
}
