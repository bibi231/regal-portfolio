import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ user, handleLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/practice-areas", label: "Practice Areas" },
    { path: "/cases", label: "Cases" },
    { path: "/team", label: "Team" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white dark:bg-gray-900 shadow-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        {/* Logo */}
        <Link to="/" className="font-bold text-xl text-gray-900 dark:text-white">
          Chief JK Gadzama
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={`relative text-gray-900 dark:text-white font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${
                location.pathname === path ? "text-indigo-600 dark:text-indigo-400" : ""
              }`}
            >
              {label}
              <span
                className={`absolute left-0 -bottom-1 h-0.5 w-full bg-indigo-600 dark:bg-indigo-400 transition-all ${
                  location.pathname === path ? "scale-x-100" : "scale-x-0 hover:scale-x-100"
                } origin-left`}
              ></span>
            </Link>
          ))}

          {user && (
            <button
              onClick={handleLogout}
              className="ml-4 px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
            >
              Logout
            </button>
          )}

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white transition"
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl focus:outline-none">
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 px-4 pb-4 space-y-3">
          {navLinks.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={`block py-2 text-lg text-gray-900 dark:text-white font-medium hover:text-indigo-600 dark:hover:text-indigo-400`}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </Link>
          ))}
          {user && (
            <button
              onClick={() => { handleLogout(); setIsOpen(false); }}
              className="w-full px-3 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
            >
              Logout
            </button>
          )}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-full px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white transition"
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      )}
    </nav>
  );
}
