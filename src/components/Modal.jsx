// src/components/Modal.jsx
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal({ content, closeModal }) {
  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [closeModal]);

  // Disable scrolling when modal is open
  useEffect(() => {
    if (content) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [content]);

  return (
    <AnimatePresence>
      {content && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeModal}
          />

          {/* Modal content */}
          <motion.div
            className="fixed inset-0 flex justify-center items-center z-50 px-4"
            initial={{ opacity: 0, scale: 0.8, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative">
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl font-bold"
                onClick={closeModal}
              >
                &times;
              </button>
              <div className="text-gray-900">{content}</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
