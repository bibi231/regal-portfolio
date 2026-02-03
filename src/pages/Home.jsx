// src/pages/Home.jsx
// Homepage with full-screen hero, JICAM section, and social media embeds
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  FaPhone, FaArrowRight, FaBalanceScale, FaGavel, FaHandshake,
  FaBuilding, FaUniversity, FaGlobe, FaTrophy, FaAward,
  FaQuoteLeft, FaStar, FaLinkedin, FaTwitter, FaFacebook,
  FaInstagram, FaExternalLinkAlt, FaMapMarkerAlt
} from 'react-icons/fa';

// Hero Section with Background Image
function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={heroRef} className="hero">
      {/* Background Image with Parallax */}
      <div className="hero-bg">
        <motion.img
          src="/assets/hero-bg.jpg"
          alt=""
          style={{ y }}
        />
      </div>

      {/* Content */}
      <motion.div className="hero-content" style={{ opacity }}>
        <div className="hero-text">
          <motion.p
            className="hero-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Senior Advocate of Nigeria
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Chief <span>Joe-Kyari Gadzama</span>
          </motion.h1>

          <motion.p
            className="hero-credentials"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            OFR • MFR • SAN • FNIALS • FCIArb • Chartered Arbitrator
          </motion.p>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Founder and Principal Partner of J-K Gadzama LLP. A distinguished Litigation
            and Commercial Lawyer, internationally respected Arbitrator, Scholar, Author,
            and Publisher. Ranked as a Band One Litigation Lawyer by Chambers and Partners.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link to="/contact" className="btn btn-primary">
              <FaPhone />
              Schedule Consultation
            </Link>
            <Link to="/about" className="btn btn-outline">
              Learn More
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// Stats Section
function StatsSection() {
  const stats = [
    { icon: FaBalanceScale, number: '38+', label: 'Years at the Bar', sub: 'Since 1986' },
    { icon: FaGavel, number: '26+', label: 'Years as SAN', sub: 'Since 1998' },
    { icon: FaTrophy, number: '100+', label: 'Landmark Cases', sub: 'All court levels' },
    { icon: FaGlobe, number: '16+', label: 'Professional Bodies', sub: 'International' },
    { icon: FaAward, number: '2', label: 'National Honours', sub: 'OFR & MFR' },
    { icon: FaUniversity, number: '12+', label: 'Practice Areas', sub: 'Full-service firm' },
  ];

  return (
    <section className="stats-section">
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ color: 'var(--gold-400)', fontFamily: 'var(--font-display)' }}
        >
          A Legacy of Excellence
        </motion.h2>
        <p style={{ color: 'var(--cream)', opacity: 0.7, marginTop: '0.5rem' }}>
          Decades of distinguished service to the legal profession
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-item"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="stat-icon">
              <stat.icon />
            </div>
            <p className="stat-number">{stat.number}</p>
            <p className="stat-label">{stat.label}</p>
            <p className="stat-description">{stat.sub}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// JICAM Section - Janada International Centre for Arbitration and Mediation
function JICAMSection() {
  return (
    <section className="section" style={{ background: 'var(--dark-800)', maxWidth: '100%' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 2rem' }}>
        <motion.div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Text Content */}
          <div>
            <span className="section-label">Alternative Dispute Resolution</span>
            <h2 style={{ fontSize: '2rem', color: 'var(--gold-400)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>
              JICAM
            </h2>
            <p style={{ color: 'var(--cream)', opacity: 0.6, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              Janada International Centre for Arbitration and Mediation
            </p>
            <div className="gold-line" style={{ marginBottom: '1.5rem' }}></div>

            <p style={{ color: 'var(--cream)', opacity: 0.85, lineHeight: 1.7, marginBottom: '1.5rem' }}>
              Established in <strong style={{ color: 'var(--gold-400)' }}>2015</strong>, JICAM is a leading international
              institution providing a neutral venue for resolving both domestic and international commercial disputes.
              Chief J-K Gadzama, SAN serves as the <strong style={{ color: 'var(--gold-400)' }}>Chairman of the Board of Trustees</strong>.
            </p>

            <p style={{ color: 'var(--cream)', opacity: 0.75, fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              In 2022, JICAM expanded to become a training hub for Alternative Dispute Resolution professionals,
              acquiring relevant training licenses and constituting qualified ADR experts.
            </p>

            {/* Services */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {['Arbitration Hearings', 'Mediation Services', 'ADR Training', 'Case Management', 'Appointing Authority'].map((service, i) => (
                <span key={i} style={{
                  padding: '0.375rem 0.75rem',
                  background: 'var(--dark-700)',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  color: 'var(--cream)',
                  opacity: 0.8
                }}>
                  {service}
                </span>
              ))}
            </div>

            {/* Address */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'var(--cream)', opacity: 0.6, fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              <FaMapMarkerAlt style={{ color: 'var(--gold-400)', marginTop: '0.2rem' }} />
              <span>Plot 1805, Damaturu Crescent, Off Ahmadu Bello Way, Garki 2, Abuja, Nigeria</span>
            </div>

            <a
              href="https://jicam.org"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ fontSize: '0.875rem' }}
            >
              <FaExternalLinkAlt /> Visit JICAM
            </a>
          </div>

          {/* Visual Placeholder */}
          <div style={{
            aspectRatio: '4/3',
            background: 'linear-gradient(135deg, var(--dark-700), var(--dark-600))',
            borderRadius: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid var(--dark-500)'
          }}>
            <FaBalanceScale style={{ fontSize: '4rem', color: 'var(--gold-400)', opacity: 0.5, marginBottom: '1rem' }} />
            <p style={{ color: 'var(--gold-400)', fontSize: '1.5rem', fontFamily: 'var(--font-display)', textAlign: 'center' }}>
              JICAM
            </p>
            <p style={{ color: 'var(--cream)', opacity: 0.5, fontSize: '0.75rem', textAlign: 'center' }}>
              Est. 2015
            </p>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .jicam-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

// Practice Areas Section
function PracticeAreasSection() {
  const areas = [
    { icon: FaGavel, title: 'Litigation', description: 'Complex civil and criminal matters at all court levels' },
    { icon: FaBalanceScale, title: 'Election Petitions', description: 'Lead counsel to INEC and major political parties' },
    { icon: FaHandshake, title: 'Arbitration & Mediation', description: 'Chartered Arbitrator and CEDR Accredited Mediator' },
    { icon: FaBuilding, title: 'Corporate Law', description: 'M&A, governance, and corporate restructuring' },
    { icon: FaUniversity, title: 'Banking & Finance', description: 'External solicitor to commercial banks' },
    { icon: FaGlobe, title: 'International Law', description: 'Cross-border disputes and transactions' },
  ];

  return (
    <section className="section">
      <div className="section-header">
        <span className="section-label">What We Do</span>
        <h2 className="section-title">Practice Areas</h2>
        <div className="gold-line gold-line-center"></div>
        <p className="section-description">
          J-K Gadzama LLP delivers exceptional legal services across diverse practice areas,
          combining deep expertise with practical solutions.
        </p>
      </div>

      <div className="cards-grid">
        {areas.map((area, index) => (
          <motion.div
            key={index}
            className="card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <div className="card-icon">
              <area.icon />
            </div>
            <h3 className="card-title">{area.title}</h3>
            <p className="card-text">{area.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        style={{ textAlign: 'center', marginTop: '3rem' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Link to="/practice-areas" className="btn btn-outline">
          View All Practice Areas
          <FaArrowRight />
        </Link>
      </motion.div>
    </section>
  );
}

// Social Media Section
function SocialMediaSection() {
  const socials = [
    {
      icon: FaLinkedin,
      name: 'LinkedIn',
      handle: 'Joe-Kyari Gadzama, SAN',
      url: 'https://ng.linkedin.com/in/joe-kyari-gadzama-san-a4748227',
      color: '#0A66C2',
      description: 'Professional updates and legal insights'
    },
    {
      icon: FaTwitter,
      name: 'Twitter',
      handle: '@JKGadzamaLLP',
      url: 'https://www.twitter.com/JKGadzamaLLP',
      color: '#1DA1F2',
      description: 'News and commentary on Nigerian law'
    },
    {
      icon: FaFacebook,
      name: 'Facebook',
      handle: 'J-K Gadzama LLP',
      url: 'https://www.facebook.com/JKGadzamallp/',
      color: '#1877F2',
      description: 'Firm events and community engagement'
    },
    {
      icon: FaInstagram,
      name: 'Instagram',
      handle: '@jkgadzamallp',
      url: 'https://www.instagram.com/jkgadzamallp/',
      color: '#E4405F',
      description: 'Behind the scenes and firm culture'
    },
  ];

  return (
    <section className="section" style={{ textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-label">Stay Connected</span>
        <h2 className="section-title">Follow Our Journey</h2>
        <div className="gold-line gold-line-center"></div>
        <p className="section-description" style={{ marginBottom: '3rem' }}>
          Connect with us on social media for the latest updates, legal insights, and firm news.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', maxWidth: '950px', margin: '0 auto' }}>
        {socials.map((social, index) => (
          <motion.a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '1.5rem',
              background: 'var(--dark-800)',
              border: '1px solid var(--dark-600)',
              borderRadius: '1rem',
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
              transition: 'all 0.3s ease'
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -4, borderColor: social.color }}
          >
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '0.75rem',
              background: `${social.color}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <social.icon style={{ fontSize: '1.5rem', color: social.color }} />
            </div>
            <p style={{ color: 'var(--cream)', fontWeight: 600, fontSize: '0.9rem' }}>
              {social.name}
            </p>
            <p style={{ color: social.color, fontSize: '0.8rem' }}>
              {social.handle}
            </p>
            <p style={{ color: 'var(--cream)', opacity: 0.5, fontSize: '0.75rem', lineHeight: 1.4 }}>
              {social.description}
            </p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      content: "Chief Gadzama's mastery of electoral law is unparalleled. His leadership during multiple election tribunals demonstrated exceptional strategic thinking.",
      author: 'Political Party Executive',
      role: 'Major Nigerian Political Party',
    },
    {
      content: "J-K Gadzama LLP's handling of our litigation matter was exemplary. Their attention to detail resulted in a favorable Supreme Court judgment.",
      author: 'Corporate Client',
      role: 'Multinational Corporation',
    },
    {
      content: "As an arbitrator, Chief Gadzama brings a rare combination of legal expertise and practical wisdom. His reputation is well-deserved.",
      author: 'Arbitration Counsel',
      role: 'London Court of International Arbitration',
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="section" style={{ background: 'var(--dark-800)', maxWidth: '100%', paddingLeft: '2rem', paddingRight: '2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <span className="section-label">Testimonials</span>
        <h2 className="section-title">What Our Clients Say</h2>
        <div className="gold-line gold-line-center"></div>

        <div style={{ marginTop: '3rem', position: 'relative', minHeight: '250px' }}>
          <FaQuoteLeft style={{ fontSize: '3rem', color: 'var(--gold-400)', opacity: 0.2, position: 'absolute', top: 0, left: 0 }} />

          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            style={{ padding: '2rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginBottom: '1.5rem' }}>
              {[1, 2, 3, 4, 5].map((_, i) => (
                <FaStar key={i} style={{ color: 'var(--gold-400)' }} />
              ))}
            </div>

            <p style={{ fontSize: '1.25rem', fontFamily: 'var(--font-body)', color: 'var(--cream)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              "{testimonials[current].content}"
            </p>

            <p style={{ color: 'var(--gold-400)', fontWeight: 600 }}>
              {testimonials[current].author}
            </p>
            <p style={{ color: 'var(--cream)', opacity: 0.6, fontSize: '0.875rem' }}>
              {testimonials[current].role}
            </p>
          </motion.div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                style={{
                  width: index === current ? '2rem' : '0.5rem',
                  height: '0.5rem',
                  borderRadius: '9999px',
                  border: 'none',
                  background: index === current ? 'var(--gold-400)' : 'var(--dark-500)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="section" style={{ textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Ready to Discuss Your Legal Matters?</h2>
        <div className="gold-line gold-line-center"></div>
        <p className="section-description" style={{ marginTop: '1.5rem' }}>
          Contact our chambers for a consultation with one of Nigeria's most distinguished legal practitioners.
        </p>
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/contact" className="btn btn-primary">
            <FaPhone />
            Contact Us
          </Link>
          <Link to="/cases" className="btn btn-outline">
            View Our Cases
            <FaArrowRight />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

// Main Home Component
export default function Home() {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <JICAMSection />
      <PracticeAreasSection />
      <SocialMediaSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}