// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Practice Areas", path: "/practice-areas" },
    { name: "Cases", path: "/cases" },
    { name: "Team", path: "/team" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, url: "https://facebook.com" },
    { icon: <FaTwitter />, url: "https://twitter.com" },
    { icon: <FaLinkedinIn />, url: "https://linkedin.com" },
    { icon: <FaInstagram />, url: "https://instagram.com" },
  ];

  return (
    <motion.footer
      className="bg-black text-white py-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between gap-8">
        
        {/* Left Section */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">Chief JK Gadzama</h2>
          <p className="text-gray-400 mb-2">Senior Lawyer | Legal Excellence in Action</p>
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} Chief JK Gadzama & Associates. All rights reserved.</p>
        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col md:flex-row justify-between">
          
          {/* Quick Links */}
          <div className="mb-6 md:mb-0">
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul>
              {quickLinks.map((link, idx) => (
                <li key={idx} className="mb-2">
                  <Link 
                    to={link.path} 
                    className="hover:text-indigo-500 transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-500 transition text-lg"
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="mt-4 text-gray-400 text-sm">
              Email: <a href="mailto:info@jkglaw.com" className="hover:text-indigo-500">info@jkglaw.com</a>
            </p>
          </div>
        </div>

      </div>
    </motion.footer>
  );
}
