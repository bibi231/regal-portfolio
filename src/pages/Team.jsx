// src/pages/Team.jsx
// Team page with real J-K Gadzama LLP partner information
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaTimes, FaGraduationCap, FaBalanceScale, FaUserTie, FaExternalLinkAlt } from 'react-icons/fa';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

// Real partner data from J-K Gadzama LLP website
const STATIC_PARTNERS_DATA = [
  {
    id: 'jkg',
    name: 'Chief Joe-Kyari Gadzama',
    title: 'SAN, OFR, MFR, FCIArb',
    role: 'Founder & Principal Partner',
    category: 'Partner',
    bio: 'Chief Joe-Kyari Gadzama, SAN, fondly known as J-K, was called to the Nigerian Bar in 1986 and became a Senior Advocate of Nigeria in 1998 — the first among his set. He is a Chartered Arbitrator, CEDR Accredited Mediator, and Life Bencher. Ranked as a Band One Litigation Lawyer by Chambers and Partners.',
    education: [
      'University of Maiduguri (LL.B Hons, 1985)',
      'Nigerian Law School (B.L., 1986)',
      'Lincoln\'s Inn, Bar of England & Wales (2008)',
      'Keble College, Oxford (Dip. ICArb, 2006)',
      'London School of Economics (Corporate & Commercial, 2011)',
    ],
    practiceAreas: ['Litigation', 'Arbitration & Mediation', 'Election Petitions', 'Constitutional Law', 'Corporate & Commercial'],
    email: 'jkg@j-kgadzamallp.com',
    profileUrl: 'https://j-kgadzamallp.com/our-people/partners/chief-joe-kyari-gadzama-san',
    featured: true,
  },
  {
    id: 'tahir',
    name: 'Prof. Tahir Mamman',
    title: 'OON, SAN',
    role: 'Partner',
    category: 'Partner',
    bio: 'Professor Tahir Mamman, OON, SAN, is a distinguished legal scholar and Senior Advocate of Nigeria. He is a leading expert in constitutional law and human rights, with extensive experience in academia and legal practice.',
    education: [],
    practiceAreas: ['Constitutional Law', 'Human Rights', 'Education Law', 'Public Interest Litigation'],
    email: 'info@j-kgadzamallp.com',
    profileUrl: 'https://j-kgadzamallp.com/our-people/partners/prof-tahir-mamman-san',
    featured: false,
  },
  {
    id: 'monguno',
    name: 'Mohammed Monguno',
    title: 'LL.B, B.L.',
    role: 'Partner',
    category: 'Partner',
    bio: 'Mohammed Monguno is a Partner at J-K Gadzama LLP with expertise in arbitration, environmental law, and human rights. He is a member of the IBA Arbitration Committee, Environment, Health and Safety Law Committee, Mediation Committee, War Crimes Committee, and Human Rights Institute.',
    education: [],
    practiceAreas: ['Arbitration', 'Environmental Law', 'Mediation', 'Human Rights', 'War Crimes'],
    email: 'info@j-kgadzamallp.com',
    profileUrl: 'https://j-kgadzamallp.com/our-people/partners/mohammed-monguno',
    featured: false,
  },
  {
    id: 'oronsaye',
    name: 'Francis Oronsaye',
    title: 'LL.B, B.L.',
    role: 'Partner',
    category: 'Partner',
    bio: 'Francis Oronsaye is an experienced Partner at J-K Gadzama LLP, providing expert legal services across the firm\'s core practice areas.',
    education: [],
    practiceAreas: ['Litigation', 'Corporate Law', 'Commercial Law'],
    email: 'info@j-kgadzamallp.com',
    profileUrl: 'https://j-kgadzamallp.com/our-people/partners/francis-oronsaye',
    featured: false,
  },
  {
    id: 'mbah',
    name: 'Geraldine Onarefu Mbah',
    title: 'LL.B, B.L.',
    role: 'Partner',
    category: 'Partner',
    bio: 'Mrs. Geraldine Mbah is a pragmatic female lawyer trained to uphold ethical standards, highly organized and known for exercising discretion and maintaining confidentiality. She has over 10 years\' experience in Corporate Law, Regulation and Governance, Labour matters and Real Estate Financing and Management.',
    education: [],
    practiceAreas: ['Corporate Law', 'Regulation & Governance', 'Labour Law', 'Real Estate Financing'],
    email: 'info@j-kgadzamallp.com',
    profileUrl: 'https://j-kgadzamallp.com/our-people/partners/geraldine-mbah',
    featured: false,
  },
  {
    id: 'onyekwere',
    name: 'Darlington Onyekwere',
    title: 'LL.B, B.L.',
    role: 'Partner',
    category: 'Partner',
    bio: 'Darlington Onyekwere is a Partner at J-K Gadzama LLP, contributing to the firm\'s reputation for excellence in legal services.',
    education: [],
    practiceAreas: ['Litigation', 'Corporate Law'],
    email: 'info@j-kgadzamallp.com',
    profileUrl: 'https://j-kgadzamallp.com/our-people/partners/darlington-onyekwere',
    featured: false,
  },
  {
    id: 'madu',
    name: 'Madu Joe Gadzama',
    title: 'LL.B, LL.M, Barrister (E&W)',
    role: 'Partner',
    category: 'Partner',
    bio: 'Madu is a multi-jurisdictional lawyer, called to the Nigerian Bar in 2015 and admitted to Lincoln\'s Inn as a barrister in England and Wales in 2019. He is Head of the Media and Publications Department and Deputy-Head of the Dispute Resolution Department. A member of CIArb and ICMC, he was elevated to Partner in 2021.',
    education: [
      'University of Law, UK (Postgraduate Diploma, 2019)',
      'University of Warwick, UK (LL.M, 2016)',
      'Nigerian Law School Abuja (B.L., 2015)',
      'University of Reading, UK (LL.B Hons, 2013)',
    ],
    practiceAreas: ['Litigation', 'Arbitration & Mediation', 'Constitutional & Electoral Law', 'Intellectual Property', 'Corporate & Commercial'],
    associations: ['International Bar Association', 'Nigerian Bar Association', 'Lincoln\'s Inn', 'Chartered Institute of Arbitrators', 'British Nigerian Law Forum'],
    email: 'madu@j-kgadzamallp.com',
    profileUrl: 'https://j-kgadzamallp.com/our-people/partners/madu-joe-gadzama',
    featured: false,
  },
  // ... (keep static data end)
];

import { useContent } from '../hooks/useContent';

// Team structure categories
const teamCategories = [
  { key: 'Partner', label: 'Partners', count: 7 },
  { key: 'Junior Partner', label: 'Junior Partners', count: null },
  { key: 'Senior Associate', label: 'Senior Associates', count: null },
  { key: 'Associate', label: 'Associates', count: null },
];

export default function Team() {
  const [selectedMember, setSelectedMember] = useState(null);
  // Remove manual loading state if we just use the hook's loading

  // Use CMS content
  const { data: partnersData, loading } = useContent('team', STATIC_PARTNERS_DATA);

  const featuredMember = partnersData.find(p => p.featured) || partnersData[0];
  const otherPartners = partnersData.filter(p => !p.featured && p.id !== featuredMember?.id);

  const getInitials = (name) => {
    return name
      .split(' ')
      .filter(part => !['Chief', 'Dr.', 'Prof.', 'Mrs.', 'Mr.', 'Ms.'].includes(part))
      .map(part => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark-900)' }}>
      {/* Hero Section */}
      <section className="section" style={{ paddingTop: '6rem', paddingBottom: '4rem', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Our People</span>
          <h1 className="section-title" style={{ marginBottom: '1rem' }}>The Team</h1>
          <div className="gold-line gold-line-center"></div>
          <p className="section-description" style={{ maxWidth: '650px', margin: '1.5rem auto 0' }}>
            J-K Gadzama LLP is home to a distinguished team of legal professionals committed to
            delivering excellence. Our team includes Partners, Junior Partners, Senior Associates,
            Associates, and dedicated support staff.
          </p>
        </motion.div>
      </section>

      {/* Featured Partner - Chief Gadzama */}
      {featuredMember && (
        <section style={{ padding: '4rem 2rem', background: 'var(--dark-800)' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <motion.div
              style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 350px) 1fr', gap: '3rem', alignItems: 'center' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {/* Profile Image */}
              <div style={{
                aspectRatio: '3/4',
                borderRadius: '1rem',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-gold)'
              }}>
                <img
                  src="/assets/gallery/jkg-san-robes.jpg"
                  alt="Chief Joe-Kyari Gadzama, SAN in his SAN robes"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                {/* Badge */}
                <div style={{
                  position: 'absolute',
                  bottom: '1rem',
                  right: '1rem',
                  background: 'var(--gold-400)',
                  color: 'var(--dark-900)',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.5rem',
                  fontWeight: 600,
                  fontSize: '0.875rem'
                }}>
                  SAN 1998
                </div>
              </div>

              {/* Content */}
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--gold-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                  {featuredMember.role}
                </p>
                <h2 style={{ fontSize: '2rem', color: 'var(--cream)', fontFamily: 'var(--font-display)', marginBottom: '0.25rem' }}>
                  {featuredMember.name}
                </h2>
                <p style={{ color: 'var(--gold-400)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  {featuredMember.title}
                </p>
                <div className="gold-line" style={{ marginBottom: '1.5rem' }}></div>
                <p style={{ color: 'var(--cream)', opacity: 0.85, lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {featuredMember.bio}
                </p>

                {/* Practice Areas */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.75rem', color: 'var(--gold-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaBalanceScale /> Practice Areas
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {featuredMember.practiceAreas.map((area, i) => (
                      <Link
                        key={i}
                        to="/practice-areas"
                        style={{
                          padding: '0.375rem 0.75rem',
                          background: 'var(--dark-700)',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          color: 'var(--cream)',
                          opacity: 0.8,
                          textDecoration: 'none',
                          transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'var(--gold-400)';
                          e.target.style.color = 'var(--dark-900)';
                          e.target.style.opacity = 1;
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'var(--dark-700)';
                          e.target.style.color = 'var(--cream)';
                          e.target.style.opacity = 0.8;
                        }}
                      >
                        {area}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <a href={`mailto:${featuredMember.email}`} className="btn btn-primary" style={{ fontSize: '0.875rem' }}>
                    <FaEnvelope /> Contact
                  </a>
                  <a
                    href={featuredMember.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{ fontSize: '0.875rem' }}
                  >
                    <FaExternalLinkAlt /> Full Profile
                  </a>
                  <a
                    href="https://ng.linkedin.com/in/joe-kyari-gadzama-san-a4748227"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '0.5rem',
                      border: '2px solid var(--gold-400)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--gold-400)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Other Partners */}
      <section className="section">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '1.75rem' }}>Our Partners</h2>

        <div className="cards-grid" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {otherPartners.map((partner, index) => (
            <motion.div
              key={partner.id}
              className="card"
              style={{ cursor: 'pointer', padding: '1.5rem' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedMember(partner)}
            >
              {/* Avatar */}
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--dark-600), var(--dark-500))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                <span style={{ fontSize: '1.5rem', color: 'var(--gold-400)', fontFamily: 'var(--font-display)' }}>
                  {getInitials(partner.name)}
                </span>
              </div>

              {/* Info */}
              <p style={{ fontSize: '0.75rem', color: 'var(--gold-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                {partner.category}
              </p>
              <h3 style={{ fontSize: '1.125rem', color: 'var(--cream)', marginBottom: '0.25rem', fontFamily: 'var(--font-display)' }}>
                {partner.name}
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--gold-400)', marginBottom: '0.75rem' }}>
                {partner.title}
              </p>
              <p style={{ fontSize: '0.875rem', color: 'var(--cream)', opacity: 0.7, lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {partner.bio}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--gold-400)', marginTop: '1rem' }}>
                View profile →
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Structure */}
      <section style={{ padding: '4rem 2rem', background: 'var(--dark-800)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ marginBottom: '1rem' }}>Our Team Structure</h2>
            <div className="gold-line gold-line-center"></div>
            <p style={{ color: 'var(--cream)', opacity: 0.8, marginTop: '1.5rem', marginBottom: '3rem' }}>
              J-K Gadzama LLP maintains a comprehensive team structure to serve our clients' diverse legal needs.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
              {[
                { icon: FaUserTie, label: 'Partners', desc: '7 Partners' },
                { icon: FaUserTie, label: 'Junior Partners', desc: 'Experienced Counsel' },
                { icon: FaGraduationCap, label: 'Senior Associates', desc: 'Specialist Advocates' },
                { icon: FaGraduationCap, label: 'Associates', desc: 'Rising Professionals' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  style={{
                    padding: '1.5rem',
                    borderRadius: '0.75rem',
                    background: 'var(--dark-700)',
                    border: '1px solid var(--dark-600)',
                    textAlign: 'center'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <item.icon style={{ fontSize: '1.5rem', color: 'var(--gold-400)', marginBottom: '0.75rem' }} />
                  <p style={{ color: 'var(--cream)', fontWeight: 600, marginBottom: '0.25rem' }}>{item.label}</p>
                  <p style={{ color: 'var(--cream)', opacity: 0.5, fontSize: '0.8rem' }}>{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <p style={{ color: 'var(--cream)', opacity: 0.5, fontSize: '0.875rem', marginTop: '2rem' }}>
              Our team also includes Practice Managers, Juris Consult, Senior Consultants, and Paralegals.
            </p>

            {/* Link to Firm Website */}
            <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--dark-600)' }}>
              <a
                href="https://j-kgadzamallp.com/our-people/partners"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ fontSize: '0.875rem' }}
              >
                <FaExternalLinkAlt /> View Full Team on J-K Gadzama LLP
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Member Detail Modal */}
      <AnimatePresence>
        {selectedMember && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.85)',
                backdropFilter: 'blur(8px)',
              }}
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '500px',
                maxHeight: '90vh',
                overflowY: 'auto',
                background: 'var(--dark-800)',
                border: '1px solid var(--gold-400)',
                borderRadius: '1rem',
                padding: '2rem',
                zIndex: 1001,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
              }}
            >
              <button
                onClick={() => setSelectedMember(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '32px',
                  height: '32px',
                  borderRadius: '0.5rem',
                  border: 'none',
                  background: 'rgba(212, 175, 55, 0.1)',
                  color: 'var(--gold-400)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  transition: 'all 0.2s'
                }}
              >
                <FaTimes />
              </button>

              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'var(--dark-900)',
                  border: '1px solid var(--gold-400)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem'
                }}>
                  <span style={{ fontSize: '1.75rem', color: 'var(--gold-400)', fontFamily: 'var(--font-display)' }}>
                    {getInitials(selectedMember.name)}
                  </span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--gold-400)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>
                  {selectedMember.category}
                </p>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--cream)', fontFamily: 'var(--font-display)', lineHeight: 1.2 }}>
                  {selectedMember.name}
                </h2>
                <p style={{ color: 'var(--cream)', opacity: 0.6, fontSize: '0.875rem', marginTop: '0.25rem' }}>{selectedMember.title}</p>
              </div>

              <div className="gold-line gold-line-center" style={{ marginBottom: '1.5rem', opacity: 0.3 }}></div>

              <p style={{ color: 'var(--cream)', opacity: 0.9, lineHeight: 1.7, marginBottom: '2rem', textAlign: 'center', fontSize: '0.95rem' }}>
                {selectedMember.bio}
              </p>

              {selectedMember.education && selectedMember.education.length > 0 && (
                <div style={{ marginBottom: '1.5rem', background: 'var(--dark-900)', padding: '1rem', borderRadius: '0.5rem' }}>
                  <h4 style={{ fontSize: '0.7rem', color: 'var(--gold-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
                    Education
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {selectedMember.education.map((edu, i) => (
                      <li key={i} style={{ color: 'var(--cream)', opacity: 0.8, fontSize: '0.85rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                        <span style={{ color: 'var(--gold-400)', marginTop: '0.2rem' }}>•</span>
                        {edu}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedMember.practiceAreas && (
                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ fontSize: '0.7rem', color: 'var(--gold-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem', textAlign: 'center' }}>
                    Practice Areas
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                    {selectedMember.practiceAreas.map((area, i) => (
                      <span key={i} style={{
                        padding: '0.35rem 0.85rem',
                        border: '1px solid rgba(212, 175, 55, 0.2)',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        color: 'var(--cream)',
                        background: 'rgba(212, 175, 55, 0.05)'
                      }}>
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <a href={`mailto:${selectedMember.email}`} className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaEnvelope /> Contact
                </a>
                <a
                  href={selectedMember.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ fontSize: '0.85rem', padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <FaExternalLinkAlt /> Full Profile
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}