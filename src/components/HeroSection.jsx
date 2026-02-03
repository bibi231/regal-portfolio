// src/components/HeroSection.jsx
// Stunning hero section with parallax effects and animations
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import ParticleBackground from './ParticleBackground';
import { AnimatedTitle, AnimatedSubtitle, FadeIn } from './AnimatedText';
import { FaArrowDown, FaPhone, FaEnvelope } from 'react-icons/fa';

export default function HeroSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const scrollToContent = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth',
        });
    };

    return (
        <section
            ref={ref}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{ background: 'linear-gradient(135deg, var(--dark-950) 0%, var(--dark-800) 100%)' }}
        >
            {/* Particle Background */}
            <ParticleBackground />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--dark-900)] z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--dark-900)]/80 via-transparent to-[var(--dark-900)]/80 z-10" />

            {/* Gold Accent Lines */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--gold-400)] to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--gold-400)] to-transparent" />

            {/* Main Content */}
            <motion.div
                className="relative z-20 text-center px-6 max-w-5xl mx-auto"
                style={{ y, opacity }}
            >
                {/* Pre-title Badge */}
                <FadeIn delay={0.2}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--gold-400)]/10 border border-[var(--gold-400)]/30 mb-8">
                        <span className="w-2 h-2 rounded-full bg-[var(--gold-400)] animate-pulse" />
                        <span className="text-sm font-medium text-[var(--gold-300)] tracking-widest uppercase">
                            Senior Advocate of Nigeria
                        </span>
                    </div>
                </FadeIn>

                {/* Main Title */}
                <AnimatedTitle
                    text="Chief Joe-Kyari Gadzama"
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-[var(--gold-400)]"
                    delay={0.5}
                />

                {/* Subtitle */}
                <AnimatedSubtitle
                    text="SAN • OFR • FCIArb • FNIALS"
                    className="text-xl md:text-2xl text-[var(--cream)] opacity-80 mb-4"
                    delay={1.2}
                />

                {/* Description */}
                <FadeIn delay={1.8}>
                    <p className="text-lg md:text-xl text-[var(--cream)] opacity-70 max-w-3xl mx-auto mb-10 leading-relaxed">
                        A distinguished legal luminary with over four decades of exemplary practice,
                        providing unparalleled counsel in Corporate Law, Litigation, Arbitration,
                        and Constitutional matters across Nigeria and internationally.
                    </p>
                </FadeIn>

                {/* CTA Buttons */}
                <FadeIn delay={2.2}>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <motion.a
                            href="/contact"
                            className="btn inline-flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaPhone className="text-sm" />
                            Schedule Consultation
                        </motion.a>
                        <motion.a
                            href="/about"
                            className="btn-outline inline-flex items-center gap-2 px-8 py-3 rounded border-2 border-[var(--gold-400)] text-[var(--gold-400)] font-semibold uppercase tracking-wider transition-all hover:bg-[var(--gold-400)] hover:text-[var(--dark-900)]"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Learn More
                        </motion.a>
                    </div>
                </FadeIn>

                {/* Quick Contact */}
                <FadeIn delay={2.6}>
                    <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-sm text-[var(--cream)] opacity-60">
                        <a
                            href="mailto:info@jkgadzama.com"
                            className="flex items-center gap-2 hover:text-[var(--gold-400)] transition-colors"
                        >
                            <FaEnvelope />
                            info@jkgadzama.com
                        </a>
                        <span className="hidden sm:block">•</span>
                        <a
                            href="tel:+2348001234567"
                            className="flex items-center gap-2 hover:text-[var(--gold-400)] transition-colors"
                        >
                            <FaPhone />
                            +234 800 123 4567
                        </a>
                    </div>
                </FadeIn>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3, duration: 0.8 }}
                onClick={scrollToContent}
            >
                <motion.div
                    className="flex flex-col items-center gap-2 text-[var(--gold-400)]"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <span className="text-xs tracking-widest uppercase opacity-60">Scroll</span>
                    <FaArrowDown className="text-lg" />
                </motion.div>
            </motion.div>

            {/* Decorative Corner Elements */}
            <div className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-[var(--gold-400)]/30" />
            <div className="absolute top-8 right-8 w-20 h-20 border-r-2 border-t-2 border-[var(--gold-400)]/30" />
            <div className="absolute bottom-8 left-8 w-20 h-20 border-l-2 border-b-2 border-[var(--gold-400)]/30" />
            <div className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-[var(--gold-400)]/30" />
        </section>
    );
}
