// src/pages/PracticeAreas.jsx
// Practice Areas page with real information from J-K Gadzama LLP
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaGavel, FaBalanceScale, FaHandshake, FaBuilding,
  FaGlobe, FaUniversity, FaShieldAlt, FaFileContract,
  FaLandmark, FaUsers, FaIndustry, FaChartLine,
  FaArrowRight
} from 'react-icons/fa';
import { FadeIn } from '../components/AnimatedText';

// Real practice areas from J-K Gadzama LLP website
const practiceAreas = [
  {
    icon: FaGavel,
    title: 'Litigation',
    description: 'Our litigation practice is recognized as one of the foremost in Nigeria. We represent clients in complex civil and criminal matters at all levels of the Nigerian judiciary, from trial courts to the Supreme Court. Chief Gadzama is ranked as a Band One Litigation Lawyer by Chambers and Partners.',
    services: [
      'Civil and Commercial Litigation',
      'Criminal Defense',
      'Constitutional Matters',
      'Supreme Court Appearances',
      'Appellate Practice',
      'Enforcement of Judgments',
    ],
    featured: true,
  },
  {
    icon: FaBalanceScale,
    title: 'Election Petitions',
    description: 'J-K Gadzama LLP has extensive experience in electoral matters, having served as lead counsel to the Independent National Electoral Commission (INEC) and major political parties in landmark electoral cases. Our expertise spans pre-election matters to tribunal proceedings.',
    services: [
      'Election Petition Tribunals',
      'Pre-Election Matters',
      'INEC Representation',
      'Political Party Advisory',
      'Electoral Appeals',
      'Constitutional Electoral Issues',
    ],
    featured: true,
  },
  {
    icon: FaHandshake,
    title: 'Arbitration & Mediation',
    description: 'Chief Gadzama is a Chartered Arbitrator and CEDR Accredited Mediator, listed in Who\'s Who Legal as an arbitration expert. As Chairman of JICAM and former Chair of CIArb Abuja Chapter, he brings unparalleled expertise to alternative dispute resolution.',
    services: [
      'International Commercial Arbitration',
      'Domestic Arbitration',
      'Mediation & Conciliation',
      'Arbitrator Appointments',
      'Institutional Arbitration',
      'ADR Advisory',
    ],
    featured: true,
  },
  {
    icon: FaBuilding,
    title: 'Corporate & Commercial Law',
    description: 'We provide comprehensive corporate legal services to local and multinational companies. From company incorporation to complex M&A transactions, our corporate team delivers strategic advice aligned with business objectives.',
    services: [
      'Mergers & Acquisitions',
      'Corporate Governance',
      'Joint Ventures',
      'Corporate Restructuring',
      'Due Diligence',
      'Shareholder Agreements',
    ],
    featured: false,
  },
  {
    icon: FaChartLine,
    title: 'Capital Markets',
    description: 'Chief Gadzama is registered with the Securities & Exchange Commission as a Capital Market Consultant. We advise on securities issuance, regulatory compliance, and all aspects of capital market transactions.',
    services: [
      'SEC Registration & Compliance',
      'IPOs and Public Offerings',
      'Securities Regulation',
      'Investment Advisory',
      'Fund Management Compliance',
      'Capital Market Disputes',
    ],
    featured: true,
  },
  {
    icon: FaIndustry,
    title: 'Project Finance',
    description: 'Having served as Federal Commissioner of the Infrastructure Concession Regulatory Commission (ICRC) and consultant to the Bureau of Public Enterprises, we bring unique insight to project finance and infrastructure development.',
    services: [
      'Public-Private Partnerships',
      'Infrastructure Financing',
      'Concession Agreements',
      'Privatization Transactions',
      'Project Documentation',
      'Regulatory Liaison',
    ],
    featured: true,
  },
  {
    icon: FaUniversity,
    title: 'Banking & Finance',
    description: 'As external solicitors to several commercial and development banks, we handle complex banking litigation, loan recovery, and financial regulatory matters. Our experience includes significant receivership appointments.',
    services: [
      'Banking Litigation',
      'Loan Recovery',
      'Receivership & Liquidation',
      'Banking Regulations',
      'Financial Services Compliance',
      'Debt Restructuring',
    ],
    featured: false,
  },
  {
    icon: FaGlobe,
    title: 'Energy & Natural Resources',
    description: 'With Chief Gadzama currently pursuing a PhD in Energy & Natural Resources Law at Nile University, our firm is positioned to provide cutting-edge advice in this evolving sector.',
    services: [
      'Oil & Gas Transactions',
      'Mining Licenses & Agreements',
      'Energy Regulatory Compliance',
      'Environmental Law',
      'Power Sector Advisory',
      'Natural Resources Litigation',
    ],
    featured: false,
  },
  {
    icon: FaLandmark,
    title: 'Constitutional Law',
    description: 'We handle matters of constitutional interpretation and fundamental rights at the highest courts. Our practice includes constitutional challenges and landmark cases that shape Nigerian jurisprudence.',
    services: [
      'Constitutional Interpretation',
      'Fundamental Rights Enforcement',
      'Judicial Review',
      'Constitutional Litigation',
      'Human Rights Matters',
      'Public Interest Litigation',
    ],
    featured: false,
  },
  {
    icon: FaShieldAlt,
    title: 'Criminal Defense',
    description: 'Having chaired the EFCC Legal Team, we understand both sides of criminal prosecution. Our criminal defense practice handles white-collar crimes, financial crimes, and complex criminal matters.',
    services: [
      'White-Collar Crime Defense',
      'Financial Crimes',
      'EFCC Matters',
      'Anti-Corruption Cases',
      'Fraud Defense',
      'Criminal Appeals',
    ],
    featured: false,
  },
  {
    icon: FaFileContract,
    title: 'Real Estate & Property',
    description: 'We advise on all aspects of real estate transactions including acquisition, development, and dispute resolution. Our team handles complex property matters across Nigeria.',
    services: [
      'Property Acquisition',
      'Land Documentation',
      'Real Estate Development',
      'Property Litigation',
      'Lease Agreements',
      'Title Investigations',
    ],
    featured: false,
  },
  {
    icon: FaUsers,
    title: 'Employment & Labour',
    description: 'Our employment practice advises both employers and employees on the full range of workplace legal issues, from contracts to dispute resolution.',
    services: [
      'Employment Contracts',
      'Workforce Restructuring',
      'Unfair Dismissal',
      'Labour Relations',
      'Workplace Policies',
      'Employment Disputes',
    ],
    featured: false,
  },
];

export default function PracticeAreas() {
  const featuredAreas = practiceAreas.filter(area => area.featured);
  const otherAreas = practiceAreas.filter(area => !area.featured);

  return (
    <div className="min-h-screen bg-[var(--dark-900)]">
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--dark-800)] to-[var(--dark-900)]" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <p className="text-[var(--gold-400)] uppercase tracking-widest text-sm mb-4">
              Our Expertise
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Practice Areas
            </h1>
            <div className="gold-line gold-line-center" />
            <p className="text-lg text-[var(--cream)] opacity-80 max-w-2xl mx-auto mt-6">
              J-K Gadzama LLP delivers exceptional legal services across diverse practice
              areas, combining deep expertise with practical solutions. Our team brings
              over 38 years of experience to every matter we handle.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Featured Practice Areas */}
      <section className="py-16 bg-[var(--dark-900)]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            className="text-2xl font-bold text-[var(--gold-400)] mb-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Core Practice Areas
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredAreas.map((area, index) => (
              <motion.div
                key={index}
                className="bg-[var(--dark-800)] border border-[var(--dark-600)] rounded-2xl p-8 hover:border-[var(--gold-400)] transition-all duration-500"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, boxShadow: 'var(--shadow-gold)' }}
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--gold-400)] to-[var(--gold-600)] flex items-center justify-center text-[var(--dark-900)] text-2xl mb-6">
                  <area.icon />
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold text-[var(--gold-400)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  {area.title}
                </h3>
                <p className="text-[var(--cream)] opacity-80 leading-relaxed mb-6">
                  {area.description}
                </p>

                {/* Services List */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-[var(--gold-400)] uppercase tracking-wider mb-3">
                    Key Services
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {area.services.map((service, serviceIndex) => (
                      <span
                        key={serviceIndex}
                        className="px-3 py-1 rounded-full bg-[var(--dark-700)] text-[var(--cream)] opacity-70 text-xs"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Practice Areas */}
      <section className="py-16 bg-[var(--dark-800)]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            className="text-2xl font-bold text-[var(--gold-400)] mb-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Additional Practice Areas
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherAreas.map((area, index) => (
              <motion.div
                key={index}
                className="bg-[var(--dark-700)] border border-[var(--dark-600)] rounded-xl p-6 hover:border-[var(--gold-400)] transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
              >
                {/* Icon & Title */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[var(--dark-600)] flex items-center justify-center text-[var(--gold-400)] text-xl">
                    <area.icon />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--gold-400)]">
                    {area.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-[var(--cream)] opacity-70 text-sm leading-relaxed mb-4">
                  {area.description}
                </p>

                {/* Services Tags */}
                <div className="flex flex-wrap gap-1">
                  {area.services.slice(0, 3).map((service, serviceIndex) => (
                    <span
                      key={serviceIndex}
                      className="px-2 py-0.5 rounded bg-[var(--dark-600)] text-[var(--cream)] opacity-60 text-xs"
                    >
                      {service}
                    </span>
                  ))}
                  {area.services.length > 3 && (
                    <span className="px-2 py-0.5 text-[var(--gold-400)] text-xs">
                      +{area.services.length - 3} more
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-[var(--dark-900)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Why Choose J-K Gadzama LLP?
            </h2>
            <div className="gold-line gold-line-center" />
            <p className="text-lg text-[var(--cream)] opacity-80 mt-6 mb-12 max-w-2xl mx-auto">
              With a principal partner ranked as a Band One Litigation Lawyer by Chambers
              and Partners and listed in Who's Who Legal, our firm delivers excellence
              backed by decades of experience.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  number: '38+',
                  label: 'Years of Excellence',
                  description: 'Since 1986 at the Nigerian Bar',
                },
                {
                  number: '100+',
                  label: 'Landmark Cases',
                  description: 'Including Supreme Court appearances',
                },
                {
                  number: '12+',
                  label: 'Practice Areas',
                  description: 'Comprehensive legal services',
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <p className="text-4xl font-bold text-[var(--gold-400)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                    {stat.number}
                  </p>
                  <p className="text-lg font-semibold text-[var(--cream)] mb-1">{stat.label}</p>
                  <p className="text-[var(--cream)] opacity-60 text-sm">{stat.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[var(--dark-800)]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-[var(--gold-400)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Need Legal Assistance?
            </h3>
            <p className="text-[var(--cream)] opacity-80 mb-8">
              Contact our chambers to discuss how we can assist with your legal matters.
            </p>
            <Link
              to="/contact"
              className="btn inline-flex items-center gap-2"
            >
              Schedule a Consultation
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}