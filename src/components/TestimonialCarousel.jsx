// src/components/TestimonialCarousel.jsx
// Testimonial carousel with legal profession-appropriate testimonials
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';

// Professional testimonials (placeholder for actual client testimonials)
const testimonials = [
    {
        id: 1,
        content: "Chief Gadzama's mastery of electoral law is unparalleled. His leadership of our legal team during multiple election tribunals demonstrated exceptional strategic thinking and unwavering commitment to justice.",
        author: 'Political Party Executive',
        role: 'Major Nigerian Political Party',
        rating: 5,
    },
    {
        id: 2,
        content: "J-K Gadzama LLP's handling of our litigation matter was exemplary. Their attention to detail, combined with decades of courtroom experience, resulted in a favorable Supreme Court judgment.",
        author: 'Corporate Client',
        role: 'Multinational Corporation',
        rating: 5,
    },
    {
        id: 3,
        content: "As an arbitrator, Chief Gadzama brings a rare combination of legal expertise and practical wisdom. His reputation in the arbitration community is well-deserved.",
        author: 'International Arbitration Counsel',
        role: 'London Court of International Arbitration',
        rating: 5,
    },
    {
        id: 4,
        content: "The firm's expertise in capital markets and regulatory compliance has been invaluable to our operations. Their understanding of Nigerian securities law is comprehensive and current.",
        author: 'Financial Services Executive',
        role: 'Nigerian Financial Institution',
        rating: 5,
    },
    {
        id: 5,
        content: "Chief Gadzama's appointment as Liquidator was instrumental in the orderly wind-down of our operations. His integrity and professionalism were evident throughout the complex process.",
        author: 'Former Corporate Director',
        role: 'Major Nigerian Enterprise',
        rating: 5,
    },
];

export default function TestimonialCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);

        return () => clearInterval(interval);
    }, [isAutoPlaying]);

    const navigate = (newDirection) => {
        setIsAutoPlaying(false);
        setDirection(newDirection);
        setCurrentIndex((prev) => {
            if (newDirection > 0) {
                return (prev + 1) % testimonials.length;
            }
            return prev === 0 ? testimonials.length - 1 : prev - 1;
        });
        // Resume auto-play after 10 seconds
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            x: direction < 0 ? 300 : -300,
            opacity: 0,
        }),
    };

    const currentTestimonial = testimonials[currentIndex];

    return (
        <section className="py-24 bg-[var(--dark-900)] relative overflow-hidden">
            {/* Background Effect */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--gold-400)] rounded-full blur-3xl" />
            </div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2
                        className="text-3xl md:text-4xl font-bold mb-4"
                        style={{ fontFamily: 'var(--font-display)' }}
                    >
                        Client Testimonials
                    </h2>
                    <div className="gold-line gold-line-center" />
                    <p className="text-lg text-[var(--cream)] opacity-80 max-w-xl mx-auto mt-4">
                        Trusted by clients across industries for legal excellence
                    </p>
                </motion.div>

                {/* Carousel */}
                <div className="relative min-h-[350px]">
                    {/* Quote Icon */}
                    <FaQuoteLeft className="absolute top-0 left-0 text-5xl text-[var(--gold-400)] opacity-20" />

                    {/* Testimonial Content */}
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                            className="text-center px-8 md:px-16"
                        >
                            {/* Stars */}
                            <div className="flex justify-center gap-1 mb-6">
                                {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                                    <FaStar key={i} className="text-[var(--gold-400)] text-xl" />
                                ))}
                            </div>

                            {/* Quote */}
                            <blockquote
                                className="text-xl md:text-2xl text-[var(--cream)] leading-relaxed mb-8"
                                style={{ fontFamily: 'var(--font-body)' }}
                            >
                                "{currentTestimonial.content}"
                            </blockquote>

                            {/* Author */}
                            <div>
                                <p className="text-[var(--gold-400)] font-semibold text-lg">
                                    {currentTestimonial.author}
                                </p>
                                <p className="text-[var(--cream)] opacity-60">
                                    {currentTestimonial.role}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none">
                        <button
                            onClick={() => navigate(-1)}
                            className="w-12 h-12 rounded-full bg-[var(--dark-800)] border border-[var(--dark-600)] flex items-center justify-center text-[var(--cream)] hover:border-[var(--gold-400)] hover:text-[var(--gold-400)] transition-all pointer-events-auto -ml-4 md:ml-0"
                            aria-label="Previous testimonial"
                        >
                            <FaChevronLeft />
                        </button>
                        <button
                            onClick={() => navigate(1)}
                            className="w-12 h-12 rounded-full bg-[var(--dark-800)] border border-[var(--dark-600)] flex items-center justify-center text-[var(--cream)] hover:border-[var(--gold-400)] hover:text-[var(--gold-400)] transition-all pointer-events-auto -mr-4 md:mr-0"
                            aria-label="Next testimonial"
                        >
                            <FaChevronRight />
                        </button>
                    </div>
                </div>

                {/* Dots Indicator */}
                <div className="flex justify-center gap-2 mt-8">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setDirection(index > currentIndex ? 1 : -1);
                                setCurrentIndex(index);
                                setIsAutoPlaying(false);
                                setTimeout(() => setIsAutoPlaying(true), 10000);
                            }}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'w-8 bg-[var(--gold-400)]'
                                    : 'bg-[var(--dark-500)] hover:bg-[var(--dark-400)]'
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Confidentiality Note */}
                <p className="text-center text-[var(--cream)] opacity-40 text-xs mt-8">
                    Client identities anonymized to protect confidentiality
                </p>
            </div>
        </section>
    );
}
