import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { Navigate } from "react-router-dom";

// Check if we're in development mode
const isDevelopment = import.meta.env.DEV || !import.meta.env.VITE_FIREBASE_API_KEY;

export default function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for development mode user first
    if (isDevelopment) {
      const devUser = localStorage.getItem('devUser');
      if (devUser) {
        setUser(JSON.parse(devUser));
        setLoading(false);
        return;
      }
    }

    // Firebase auth listener
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--dark-900)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--gold-400)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--cream)] opacity-60">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return children;
}
