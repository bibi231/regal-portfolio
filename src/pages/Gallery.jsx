// src/pages/Gallery.jsx
// Photo Gallery page with lightbox and responsive grid
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';

// Gallery images data
const galleryImages = [
    {
        id: 1,
        src: '/assets/gallery/jkg-san-robes.jpg',
        alt: 'Chief Joe-Kyari Gadzama, SAN in traditional SAN robes and wig',
        title: 'Senior Advocate of Nigeria',
        description: 'Chief Gadzama in his SAN robes - a distinction he achieved in 1998, becoming the first among his 1986 set.',
        category: 'Professional',
    },
    {
        id: 2,
        src: '/assets/gallery/jkg-library-portrait.jpg',
        alt: 'Chief Joe-Kyari Gadzama in his law library',
        title: 'Distinguished Legal Scholar',
        description: 'A portrait of Chief Gadzama in his chambers, surrounded by legal texts representing decades of practice.',
        category: 'Professional',
    },
    {
        id: 3,
        src: '/assets/gallery/jkg-casual.jpg',
        alt: 'Chief Joe-Kyari Gadzama casual portrait',
        title: 'The Man Behind the Robes',
        description: 'Chief Gadzama in a relaxed moment, showcasing his warm personality outside the courtroom.',
        category: 'Personal',
    },
    {
        id: 4,
        src: '/assets/gallery/jkg-traditional.jpg',
        alt: 'Chief Joe-Kyari Gadzama with wife in traditional attire',
        title: 'Family & Heritage',
        description: 'Chief Gadzama with his wife, celebrating Nigerian heritage in traditional attire.',
        category: 'Personal',
    },
];

export default function Gallery() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'Professional', 'Personal'];

    const filteredImages = filter === 'All'
        ? galleryImages
        : galleryImages.filter(img => img.category === filter);

    const currentIndex = selectedImage
        ? filteredImages.findIndex(img => img.id === selectedImage.id)
        : -1;

    const goToNext = () => {
        if (currentIndex < filteredImages.length - 1) {
            setSelectedImage(filteredImages[currentIndex + 1]);
        }
    };

    const goToPrev = () => {
        if (currentIndex > 0) {
            setSelectedImage(filteredImages[currentIndex - 1]);
        }
    };

    // Handle keyboard navigation
    const handleKeyDown = (e) => {
        if (e.key === 'Escape') setSelectedImage(null);
        if (e.key === 'ArrowRight') goToNext();
        if (e.key === 'ArrowLeft') goToPrev();
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--dark-900)' }}>
            {/* Hero Section */}
            <section className="section" style={{ paddingTop: '6rem', paddingBottom: '3rem', textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">Visual Journey</span>
                    <h1 className="section-title" style={{ marginBottom: '1rem' }}>Photo Gallery</h1>
                    <div className="gold-line gold-line-center"></div>
                    <p className="section-description" style={{ maxWidth: '600px', margin: '1.5rem auto 0' }}>
                        A visual chronicle of Chief Joe-Kyari Gadzama's distinguished career
                        in law, arbitration, and public service.
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            style={{
                                padding: '0.5rem 1.25rem',
                                borderRadius: '9999px',
                                border: 'none',
                                background: filter === cat ? 'var(--gold-400)' : 'var(--dark-700)',
                                color: filter === cat ? 'var(--dark-900)' : 'var(--cream)',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </section>

            {/* Gallery Grid */}
            <section style={{ padding: '2rem' }}>
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '1.5rem',
                }}>
                    <AnimatePresence mode="popLayout">
                        {filteredImages.map((image, index) => (
                            <motion.div
                                key={image.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                onClick={() => setSelectedImage(image)}
                                style={{
                                    position: 'relative',
                                    aspectRatio: '4/5',
                                    borderRadius: '1rem',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    background: 'var(--dark-800)',
                                }}
                                whileHover={{ scale: 1.02 }}
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.5s ease',
                                    }}
                                    loading="lazy"
                                />

                                {/* Overlay */}
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 50%)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'flex-end',
                                    padding: '1.5rem',
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease',
                                }}
                                    className="gallery-overlay"
                                >
                                    <span style={{
                                        fontSize: '0.7rem',
                                        color: 'var(--gold-400)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        marginBottom: '0.25rem'
                                    }}>
                                        {image.category}
                                    </span>
                                    <h3 style={{ color: 'var(--cream)', fontSize: '1.125rem', marginBottom: '0.5rem' }}>
                                        {image.title}
                                    </h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-400)', fontSize: '0.8rem' }}>
                                        <FaExpand /> View
                                    </div>
                                </div>

                                {/* Category Badge */}
                                <div style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    padding: '0.25rem 0.75rem',
                                    background: 'rgba(10,10,10,0.7)',
                                    backdropFilter: 'blur(10px)',
                                    borderRadius: '9999px',
                                    fontSize: '0.65rem',
                                    color: 'var(--gold-400)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                }}>
                                    {image.category}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <style>{`
          .gallery-overlay:hover,
          div:hover > .gallery-overlay {
            opacity: 1 !important;
          }
        `}</style>
            </section>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedImage(null)}
                            onKeyDown={handleKeyDown}
                            tabIndex={0}
                            style={{
                                position: 'fixed',
                                inset: 0,
                                background: 'rgba(0,0,0,0.95)',
                                backdropFilter: 'blur(20px)',
                                zIndex: 2000,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '2rem',
                            }}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedImage(null)}
                                style={{
                                    position: 'absolute',
                                    top: '1.5rem',
                                    right: '1.5rem',
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '50%',
                                    border: 'none',
                                    background: 'var(--dark-700)',
                                    color: 'var(--cream)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.25rem',
                                    zIndex: 2001,
                                }}
                            >
                                <FaTimes />
                            </button>

                            {/* Navigation Arrows */}
                            {currentIndex > 0 && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); goToPrev(); }}
                                    style={{
                                        position: 'absolute',
                                        left: '1.5rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        border: 'none',
                                        background: 'var(--dark-700)',
                                        color: 'var(--cream)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.25rem',
                                    }}
                                >
                                    <FaChevronLeft />
                                </button>
                            )}

                            {currentIndex < filteredImages.length - 1 && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); goToNext(); }}
                                    style={{
                                        position: 'absolute',
                                        right: '1.5rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '50%',
                                        border: 'none',
                                        background: 'var(--dark-700)',
                                        color: 'var(--cream)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.25rem',
                                    }}
                                >
                                    <FaChevronRight />
                                </button>
                            )}

                            {/* Image */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                    maxWidth: '90%',
                                    maxHeight: '85vh',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                }}
                            >
                                <img
                                    src={selectedImage.src}
                                    alt={selectedImage.alt}
                                    style={{
                                        maxWidth: '100%',
                                        maxHeight: '70vh',
                                        objectFit: 'contain',
                                        borderRadius: '0.5rem',
                                        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                                    }}
                                />
                                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                                    <h3 style={{ color: 'var(--gold-400)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                                        {selectedImage.title}
                                    </h3>
                                    <p style={{ color: 'var(--cream)', opacity: 0.7, fontSize: '0.9rem', maxWidth: '500px' }}>
                                        {selectedImage.description}
                                    </p>
                                    <p style={{ color: 'var(--cream)', opacity: 0.4, fontSize: '0.75rem', marginTop: '0.5rem' }}>
                                        {currentIndex + 1} / {filteredImages.length}
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
