// src/pages/Awards.jsx
// Awards & Associations page with 3D design elements and video backgrounds
import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    FaTrophy, FaMedal, FaAward, FaUniversity, FaGlobe, FaUsers,
    FaCertificate, FaBalanceScale, FaStar, FaChevronDown, FaExternalLinkAlt
} from 'react-icons/fa';

// National Honours Data
const nationalHonours = [
    {
        id: 'ofr',
        title: 'Officer of the Order of the Federal Republic',
        acronym: 'OFR',
        year: 2008,
        description: 'One of Nigeria\'s highest national honours, conferred by the President in recognition of outstanding service to the nation.',
        icon: FaMedal,
        color: '#C9A227',
    },
    {
        id: 'mfr',
        title: 'Member of the Order of the Federal Republic',
        acronym: 'MFR',
        year: 2002,
        description: 'A prestigious national honour awarded for distinguished contributions to national development.',
        icon: FaMedal,
        color: '#D4AF37',
    },
    {
        id: 'san',
        title: 'Senior Advocate of Nigeria',
        acronym: 'SAN',
        year: 1998,
        description: 'The highest professional rank in the Nigerian legal profession. Chief Gadzama was the first among his 1986 set to achieve this distinction.',
        icon: FaTrophy,
        color: '#FFD700',
    },
];

// Professional Associations
const professionalAssociations = [
    {
        category: 'Arbitration & ADR',
        icon: FaBalanceScale,
        associations: [
            { name: 'Fellow, Chartered Institute of Arbitrators (UK)', acronym: 'FCIArb', since: '2006' },
            { name: 'Chartered Arbitrator, CIArb', description: 'Highest grade of CIArb membership' },
            { name: 'Chairman, JICAM Board of Trustees', link: 'https://jicam.org' },
            { name: 'Panel of Arbitrators, Lagos Court of Arbitration' },
            { name: 'CEDR Accredited Mediator', since: '2008' },
            { name: 'Fellow, Institute of Chartered Mediators & Conciliators (ICMC)' },
            { name: 'Fellow, Nigerian Institute of Chartered Arbitrators (FNICArb)' },
        ],
    },
    {
        category: 'Bar Associations',
        icon: FaUsers,
        associations: [
            { name: 'Nigerian Bar Association', since: '1986' },
            { name: 'Life Bencher, Body of Benchers of Nigeria' },
            { name: 'Lincoln\'s Inn, Bar of England & Wales', since: '2008' },
            { name: 'International Bar Association', since: '1997' },
            { name: 'Commonwealth Lawyers Association' },
        ],
    },
    {
        category: 'Legal Institutes',
        icon: FaCertificate,
        associations: [
            { name: 'Fellow, Nigerian Institute of Advanced Legal Studies', acronym: 'FNIALS' },
            { name: 'Member, London Court of International Arbitration' },
            { name: 'Member, International Commission of Jurists' },
            { name: 'Member, Pan African Lawyers Union' },
        ],
    },
    {
        category: 'Academic & Leadership',
        icon: FaUniversity,
        associations: [
            { name: 'Visitor, Nigerian Law School (appointed by President)' },
            { name: 'Honorary Professor, Nile University' },
            { name: 'Member, Board of Governors, IBB University Lapai' },
            { name: 'Founder, J-K Gadzama LLP Law Foundation' },
        ],
    },
];

// Recognition & Rankings
const recognitions = [
    { title: 'Band One Litigation Lawyer', source: 'Chambers and Partners', year: '2023' },
    { title: 'Leading Lawyer', source: 'IFLR1000', year: '2023' },
    { title: 'Recommended Lawyer', source: 'Legal 500', year: '2023' },
    { title: 'Distinguished Legal Practitioner', source: 'Who\'s Who Legal', year: '2022' },
];

export default function Awards() {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div style={{ minHeight: '100vh', background: 'var(--dark-900)' }}>
            {/* Hero Section with 3D Elements */}
            <section
                ref={heroRef}
                style={{
                    minHeight: '80vh',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    background: 'linear-gradient(135deg, var(--dark-900) 0%, #1a1510 50%, var(--dark-900) 100%)'
                }}
            >
                {/* Animated Background Elements */}
                <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
                    {/* Floating 3D-like elements */}
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            style={{
                                position: 'absolute',
                                width: '150px',
                                height: '150px',
                                borderRadius: '20px',
                                background: `linear-gradient(135deg, rgba(212, 175, 55, ${0.05 + i * 0.02}), transparent)`,
                                border: '1px solid rgba(212, 175, 55, 0.1)',
                                left: `${15 + i * 15}%`,
                                top: `${20 + (i % 3) * 25}%`,
                                transform: 'rotate(45deg)',
                            }}
                            animate={{
                                y: [0, -30, 0],
                                rotate: [45, 50, 45],
                                scale: [1, 1.05, 1],
                            }}
                            transition={{
                                duration: 4 + i * 0.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: i * 0.3,
                            }}
                        />
                    ))}

                    {/* Glowing orbs */}
                    <motion.div
                        style={{
                            position: 'absolute',
                            width: '400px',
                            height: '400px',
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
                            left: '10%',
                            top: '20%',
                            filter: 'blur(60px)',
                        }}
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 6, repeat: Infinity }}
                    />
                    <motion.div
                        style={{
                            position: 'absolute',
                            width: '300px',
                            height: '300px',
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
                            right: '15%',
                            bottom: '20%',
                            filter: 'blur(40px)',
                        }}
                        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                    />
                </div>

                {/* Hero Content */}
                <motion.div style={{ y, opacity, position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 2rem' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        style={{
                            width: '120px',
                            height: '120px',
                            margin: '0 auto 2rem',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, var(--gold-400), var(--gold-600))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 20px 60px rgba(212, 175, 55, 0.4)',
                        }}
                    >
                        <FaTrophy style={{ fontSize: '3rem', color: 'var(--dark-900)' }} />
                    </motion.div>

                    <motion.span
                        className="section-label"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Recognition & Excellence
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            color: 'var(--gold-400)',
                            marginBottom: '1rem',
                            fontFamily: 'var(--font-display)'
                        }}
                    >
                        Awards & Associations
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        style={{
                            color: 'var(--cream)',
                            opacity: 0.8,
                            maxWidth: '700px',
                            margin: '0 auto 2rem',
                            fontSize: '1.1rem',
                            lineHeight: 1.7
                        }}
                    >
                        Over four decades of distinguished service recognized through national honours,
                        professional memberships, and international accolades.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <FaChevronDown
                            style={{
                                fontSize: '1.5rem',
                                color: 'var(--gold-400)',
                                animation: 'bounce 2s infinite'
                            }}
                        />
                    </motion.div>
                </motion.div>

                <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(10px); }
          }
        `}</style>
            </section>

            {/* National Honours Section */}
            <section className="section" style={{ paddingTop: '4rem' }}>
                <div className="section-header">
                    <span className="section-label">Highest Recognition</span>
                    <h2 className="section-title">National Honours</h2>
                    <div className="gold-line gold-line-center"></div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>
                    {nationalHonours.map((honour, index) => (
                        <motion.div
                            key={honour.id}
                            initial={{ opacity: 0, y: 30, rotateX: -10 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            whileHover={{ scale: 1.02, translateY: -5 }}
                            style={{
                                padding: '2rem',
                                background: 'linear-gradient(145deg, var(--dark-800), var(--dark-700))',
                                borderRadius: '1.5rem',
                                border: '1px solid var(--dark-600)',
                                position: 'relative',
                                overflow: 'hidden',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                            }}
                        >
                            {/* Shine effect */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: '1px',
                                background: `linear-gradient(90deg, transparent, ${honour.color}40, transparent)`,
                            }} />

                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '1rem',
                                    background: `linear-gradient(135deg, ${honour.color}30, ${honour.color}10)`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                }}>
                                    <honour.icon style={{ fontSize: '1.5rem', color: honour.color }} />
                                </div>

                                <div>
                                    <p style={{
                                        fontSize: '2rem',
                                        fontWeight: 700,
                                        color: honour.color,
                                        fontFamily: 'var(--font-display)',
                                        lineHeight: 1
                                    }}>
                                        {honour.acronym}
                                    </p>
                                    <p style={{
                                        color: 'var(--cream)',
                                        fontSize: '0.9rem',
                                        marginTop: '0.25rem',
                                        opacity: 0.6
                                    }}>
                                        Conferred {honour.year}
                                    </p>
                                </div>
                            </div>

                            <h3 style={{
                                color: 'var(--cream)',
                                fontSize: '1rem',
                                marginTop: '1.5rem',
                                fontWeight: 600
                            }}>
                                {honour.title}
                            </h3>

                            <p style={{
                                color: 'var(--cream)',
                                opacity: 0.7,
                                fontSize: '0.875rem',
                                marginTop: '0.75rem',
                                lineHeight: 1.6
                            }}>
                                {honour.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* International Rankings */}
            <section style={{ padding: '4rem 2rem', background: 'var(--dark-800)' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                    <span className="section-label">International Recognition</span>
                    <h2 className="section-title">Rankings & Accolades</h2>
                    <div className="gold-line gold-line-center"></div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1.5rem',
                        marginTop: '3rem'
                    }}>
                        {recognitions.map((rec, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                style={{
                                    padding: '1.5rem',
                                    background: 'var(--dark-700)',
                                    borderRadius: '0.75rem',
                                    border: '1px solid var(--dark-600)',
                                }}
                            >
                                <FaStar style={{ color: 'var(--gold-400)', fontSize: '1.25rem', marginBottom: '0.75rem' }} />
                                <p style={{ color: 'var(--cream)', fontWeight: 600, fontSize: '0.9rem' }}>{rec.title}</p>
                                <p style={{ color: 'var(--gold-400)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{rec.source}</p>
                                <p style={{ color: 'var(--cream)', opacity: 0.5, fontSize: '0.75rem' }}>{rec.year}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Professional Associations */}
            <section className="section">
                <div className="section-header">
                    <span className="section-label">Professional Memberships</span>
                    <h2 className="section-title">Associations & Institutes</h2>
                    <div className="gold-line gold-line-center"></div>
                    <p className="section-description">
                        Member of over 16 distinguished professional bodies across Nigeria, the UK, and internationally.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {professionalAssociations.map((category, catIndex) => (
                        <motion.div
                            key={catIndex}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                            className="card"
                            style={{ padding: '1.5rem' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                <div style={{
                                    width: '45px',
                                    height: '45px',
                                    borderRadius: '0.75rem',
                                    background: 'linear-gradient(135deg, var(--gold-400), var(--gold-600))',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}>
                                    <category.icon style={{ fontSize: '1.25rem', color: 'var(--dark-900)' }} />
                                </div>
                                <h3 style={{ color: 'var(--gold-400)', fontSize: '1rem' }}>{category.category}</h3>
                            </div>

                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {category.associations.map((assoc, assocIndex) => (
                                    <li
                                        key={assocIndex}
                                        style={{
                                            padding: '0.5rem 0',
                                            borderBottom: assocIndex < category.associations.length - 1 ? '1px solid var(--dark-600)' : 'none',
                                        }}
                                    >
                                        <p style={{ color: 'var(--cream)', fontSize: '0.85rem', opacity: 0.9 }}>
                                            {assoc.link ? (
                                                <a
                                                    href={assoc.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{ color: 'var(--cream)', textDecoration: 'none' }}
                                                >
                                                    {assoc.name} <FaExternalLinkAlt style={{ fontSize: '0.6rem', opacity: 0.5 }} />
                                                </a>
                                            ) : assoc.name}
                                        </p>
                                        {assoc.acronym && (
                                            <span style={{
                                                display: 'inline-block',
                                                marginTop: '0.25rem',
                                                padding: '0.125rem 0.5rem',
                                                background: 'var(--dark-600)',
                                                borderRadius: '9999px',
                                                fontSize: '0.65rem',
                                                color: 'var(--gold-400)',
                                            }}>
                                                {assoc.acronym}
                                            </span>
                                        )}
                                        {assoc.since && (
                                            <span style={{
                                                color: 'var(--cream)',
                                                opacity: 0.4,
                                                fontSize: '0.7rem',
                                                marginLeft: '0.5rem'
                                            }}>
                                                Since {assoc.since}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="section-title">Partner with Excellence</h2>
                    <div className="gold-line gold-line-center"></div>
                    <p className="section-description" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
                        Work with a legal professional recognized at the highest levels nationally and internationally.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                        <Link to="/contact" className="btn btn-primary">
                            Schedule Consultation
                        </Link>
                        <Link to="/about" className="btn btn-outline">
                            Learn More About Chief Gadzama
                        </Link>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
