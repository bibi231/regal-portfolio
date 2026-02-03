// src/components/StatCounter.jsx
// Animated statistics counters with real J-K Gadzama LLP stats
import { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { FaBalanceScale, FaGavel, FaTrophy, FaUsers, FaGlobe, FaAward } from 'react-icons/fa';

// Real statistics from research
const stats = [
    {
        icon: FaBalanceScale,
        number: 38,
        suffix: '+',
        label: 'Years at the Bar',
        description: 'Since 1986',
    },
    {
        icon: FaGavel,
        number: 26,
        suffix: '+',
        label: 'Years as SAN',
        description: 'Since 1998',
    },
    {
        icon: FaTrophy,
        number: 100,
        suffix: '+',
        label: 'Landmark Cases',
        description: 'At all court levels',
    },
    {
        icon: FaGlobe,
        number: 16,
        suffix: '+',
        label: 'Professional Bodies',
        description: 'International memberships',
    },
    {
        icon: FaAward,
        number: 2,
        suffix: '',
        label: 'National Honours',
        description: 'OFR & MFR',
    },
    {
        icon: FaUsers,
        number: 12,
        suffix: '+',
        label: 'Practice Areas',
        description: 'Full-service firm',
    },
];

function AnimatedNumber({ value, suffix = '' }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const spring = useSpring(0, { duration: 2000, bounce: 0 });
    const display = useTransform(spring, (current) => Math.round(current));
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            spring.set(value);
        }
    }, [isInView, spring, value]);

    useEffect(() => {
        const unsubscribe = display.on('change', (latest) => {
            setDisplayValue(latest);
        });
        return unsubscribe;
    }, [display]);

    return (
        <span ref={ref}>
            {displayValue}{suffix}
        </span>
    );
}

export default function StatCounter() {
    return (
        <section className="py-20 bg-[var(--dark-800)] relative overflow-hidden">
            {/* Background Effect */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--gold-400)] rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[var(--gold-400)] rounded-full blur-3xl" />
            </div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-2xl md:text-3xl font-bold text-[var(--gold-400)]" style={{ fontFamily: 'var(--font-display)' }}>
                        A Legacy of Excellence
                    </h2>
                    <p className="text-[var(--cream)] opacity-70 mt-2">
                        Decades of distinguished service to the legal profession
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className="text-center group"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="w-14 h-14 mx-auto rounded-xl bg-[var(--dark-700)] border border-[var(--dark-600)] flex items-center justify-center text-[var(--gold-400)] text-xl mb-4 group-hover:bg-[var(--gold-400)] group-hover:text-[var(--dark-900)] transition-all duration-300">
                                <stat.icon />
                            </div>
                            <div
                                className="text-3xl md:text-4xl font-bold text-[var(--gold-400)] mb-1"
                                style={{ fontFamily: 'var(--font-display)' }}
                            >
                                <AnimatedNumber value={stat.number} suffix={stat.suffix} />
                            </div>
                            <p className="text-[var(--cream)] font-medium text-sm mb-1">{stat.label}</p>
                            <p className="text-[var(--cream)] opacity-50 text-xs">{stat.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
