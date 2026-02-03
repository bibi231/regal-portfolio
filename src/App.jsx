// src/App.jsx
// Main application with horizontal navigation layout
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { FaHome, FaUser, FaBalanceScale, FaGavel, FaUsers, FaEnvelope, FaLinkedin, FaTwitter, FaBars, FaTimes, FaLock, FaAward, FaExternalLinkAlt, FaImages } from 'react-icons/fa';
import { AnimatePresence, motion } from 'framer-motion';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import PracticeAreas from './pages/PracticeAreas';
import Cases from './pages/Cases';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Awards from './pages/Awards';
import Gallery from './pages/Gallery';
import ProtectedRoute from './components/ProtectedRoute';

// Navigation items
const navItems = [
  { path: '/', label: 'Home', icon: FaHome },
  { path: '/about', label: 'About', icon: FaUser },
  { path: '/practice-areas', label: 'Services', icon: FaBalanceScale },
  { path: '/cases', label: 'Cases', icon: FaGavel },
  { path: '/team', label: 'Team', icon: FaUsers },
  { path: '/awards', label: 'Awards', icon: FaAward },
  { path: '/gallery', label: 'Gallery', icon: FaImages },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Handle scroll for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      {/* Brand */}
      <Link to="/" className="navbar-brand">
        <div>
          <h1>JK Gadzama</h1>
          <span>Senior Advocate of Nigeria</span>
        </div>
      </Link>

      {/* Desktop Navigation */}
      <ul className={`navbar-nav ${isOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink to="/contact" className="navbar-contact">
            Contact
          </NavLink>
        </li>
      </ul>

      {/* Mobile Toggle */}
      <button
        className="navbar-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-brand">JK Gadzama</p>
        <p className="footer-text">
          © {new Date().getFullYear()} J-K Gadzama LLP. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="footer-links">
          <a href="https://ng.linkedin.com/in/joe-kyari-gadzama-san-a4748227" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="https://www.twitter.com/JKGadzamaLLP" target="_blank" rel="noopener noreferrer" title="Twitter">
            <FaTwitter />
          </a>
          <a href="mailto:info@j-kgadzamallp.com" title="Email">
            <FaEnvelope />
          </a>
        </div>

        {/* Footer Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          marginTop: '1.5rem',
          flexWrap: 'wrap',
          fontSize: '0.8rem'
        }}>
          <a
            href="https://j-kgadzamallp.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--cream)', opacity: 0.6, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
          >
            <FaExternalLinkAlt style={{ fontSize: '0.7rem' }} /> J-K Gadzama LLP
          </a>
          <a
            href="https://jicam.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--cream)', opacity: 0.6, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
          >
            <FaExternalLinkAlt style={{ fontSize: '0.7rem' }} /> JICAM
          </a>
          <Link
            to="/login"
            style={{ color: 'var(--cream)', opacity: 0.4, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
          >
            <FaLock style={{ fontSize: '0.7rem' }} /> Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

// Page transition wrapper
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

function AppContent() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <main className="main-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/practice-areas" element={<PageWrapper><PracticeAreas /></PageWrapper>} />
            <Route path="/cases" element={<PageWrapper><Cases /></PageWrapper>} />
            <Route path="/team" element={<PageWrapper><Team /></PageWrapper>} />
            <Route path="/awards" element={<PageWrapper><Awards /></PageWrapper>} />
            <Route path="/gallery" element={<PageWrapper><Gallery /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
            <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
            <Route path="/admin/*" element={
              <ProtectedRoute>
                <PageWrapper><Admin /></PageWrapper>
              </ProtectedRoute>
            } />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}
