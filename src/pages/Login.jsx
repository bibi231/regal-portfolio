// src/pages/Login.jsx
// Admin Login page with development mode support
import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { auth, db } from '../firebase';
import { FaLock, FaEnvelope, FaArrowRight } from 'react-icons/fa';

// Development credentials (for testing only - remove in production)
const DEV_CREDENTIALS = {
  email: 'admin@jkgadzama.com',
  password: 'JKGadmin2024!',
};

// Check if we're in development mode
const isDevelopment = import.meta.env.DEV || !import.meta.env.VITE_FIREBASE_API_KEY;

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Development mode: use simple credential check
      if (isDevelopment) {
        if (email === DEV_CREDENTIALS.email && password === DEV_CREDENTIALS.password) {
          // Create a mock user object for development
          const mockUser = {
            uid: 'dev-admin-001',
            email: email,
            displayName: 'Admin User',
            isDevMode: true,
          };

          // Store in localStorage for persistence
          localStorage.setItem('devUser', JSON.stringify(mockUser));

          if (setUser) setUser(mockUser);

          // Force navigation to admin
          window.location.href = '/admin';
          return;
        } else {
          setError('Invalid email or password.');
          setLoading(false);
          return;
        }
      }

      // Production mode: use Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Check if user has admin role
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (userDoc.exists() && userDoc.data().role === 'admin') {
        if (setUser) setUser(user);
        window.location.href = '/admin';
      } else {
        setError('Access denied. Administrator privileges required.');
        await auth.signOut();
      }
    } catch (err) {
      console.error('Login error:', err);
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setError('Invalid email or password.');
      } else if (err.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please try again later.');
      } else {
        setError('Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--dark-900)] flex items-center justify-center px-6">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--gold-400)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--gold-400)]/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[var(--gold-400)] to-[var(--gold-600)] flex items-center justify-center text-[var(--dark-900)] text-2xl mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <FaLock />
          </motion.div>
          <h1
            className="text-3xl font-bold text-[var(--gold-400)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Admin Portal
          </h1>
          <p className="text-[var(--cream)] opacity-60 mt-2">
            Sign in to access the dashboard
          </p>
        </div>

        {/* Login Form */}
        <motion.form
          className="bg-[var(--dark-800)] border border-[var(--dark-600)] rounded-2xl p-8 shadow-2xl"
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {error && (
            <motion.div
              className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.div>
          )}

          <div className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--cream)] opacity-80 mb-2">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--cream)] opacity-40" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@jkgadzama.com"
                  className="input pl-12"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[var(--cream)] opacity-80 mb-2">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--cream)] opacity-40" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input pl-12"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn w-full flex items-center justify-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-[var(--dark-900)] border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <FaArrowRight />
                </>
              )}
            </button>
          </div>
        </motion.form>

        {/* Footer */}
        <p className="text-center text-[var(--cream)] opacity-40 text-sm mt-8">
          Protected area. Authorized personnel only.
        </p>
      </motion.div>
    </div>
  );
}