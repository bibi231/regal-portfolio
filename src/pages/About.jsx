// src/pages/About.jsx
// About page for Chief Joe-Kyari Gadzama, SAN - Real biographical information
import { motion } from 'framer-motion';
import { FaStar, FaGraduationCap, FaTrophy, FaBook, FaBalanceScale, FaGavel, FaUniversity, FaGlobe, FaUsers, FaBriefcase } from 'react-icons/fa';
import { FadeIn } from '../components/AnimatedText';

// Real Education from research
const education = [
  {
    year: '2024-Present',
    title: 'PhD Candidate - Energy & Natural Resources Law',
    institution: 'Nile University of Nigeria',
    icon: FaGraduationCap,
  },
  {
    year: '2010',
    title: 'Short Course in Regulation',
    institution: 'London School of Economics and Political Science, UK',
    icon: FaGraduationCap,
  },
  {
    year: '2009',
    title: 'Public-Private Partnerships Training',
    institution: 'Institute for Public-Private Partnerships (IP3), Washington DC, USA',
    icon: FaGraduationCap,
  },
  {
    year: '2008',
    title: 'Called to the Bar of England and Wales',
    institution: 'Lincoln\'s Inn, London',
    icon: FaBalanceScale,
  },
  {
    year: '2006',
    title: 'Diploma in International Commercial Arbitration',
    institution: 'Keble College, Oxford University, UK',
    icon: FaGraduationCap,
  },
  {
    year: '1986',
    title: 'Nigerian Law School (B.L.)',
    institution: 'Lagos, Nigeria',
    icon: FaGavel,
  },
  {
    year: '1985',
    title: 'Bachelor of Laws (LL.B Hons)',
    institution: 'University of Maiduguri, Nigeria',
    icon: FaUniversity,
  },
];

// Real Career Milestones from research
const timeline = [
  {
    year: '1986',
    title: 'Called to the Nigerian Bar',
    description: 'Began a distinguished legal career with admission to the Nigerian Bar Association.',
    icon: FaGavel,
  },
  {
    year: '1998',
    title: 'Conferred Senior Advocate of Nigeria (SAN)',
    description: 'First among the 1986 set of the Nigerian Law School to achieve this distinction.',
    icon: FaTrophy,
  },
  {
    year: '2004',
    title: 'National Honour: Member of the Federal Republic (MFR)',
    description: 'Conferred national honour in recognition of service to the nation.',
    icon: FaStar,
  },
  {
    year: '2008',
    title: 'Admitted to Lincoln\'s Inn',
    description: 'Called to the Bar of England and Wales, expanding international practice.',
    icon: FaGlobe,
  },
  {
    year: '2014',
    title: 'National Honour: Officer of the Federal Republic (OFR)',
    description: 'Elevated national honour for outstanding contributions to law and nation.',
    icon: FaStar,
  },
  {
    year: '2021',
    title: 'Life Bencher & Mentoring Committee Chair',
    description: 'Appointed by Body of Benchers to chair the Mentoring Committee for Young Lawyers.',
    icon: FaUsers,
  },
];

// Real Professional Associations from research
const professionalAssociations = [
  'International Bar Association',
  'Nigerian Bar Association',
  'International Division of the Law Society of England and Wales',
  'Bar of England and Wales',
  'South Eastern Circuit of the Bar of England and Wales',
  'American Bar Association (Associate)',
  'Chartered Institute of Arbitrators (UK)',
  'African Bar Association',
  'Commonwealth Lawyers\' Association',
  'Pan African Lawyers\' Union',
  'West African Bar Association',
  'Lincoln\'s Inn',
  'British Nigerian Law Forum',
  'London Court of International Arbitration (LCIA)',
  'Centre for Effective Dispute Resolution (CEDR)',
  'Mauritius International Arbitration Centre (MIAC)',
];

// Real Leadership Positions from research
const leadershipPositions = [
  {
    title: 'Chairman, Board of Trustees',
    organization: 'Janada International Centre for Arbitration and Mediation (JICAM)',
    current: true,
  },
  {
    title: 'Chairman',
    organization: 'Vox Populi Foundation for Leadership',
    current: true,
  },
  {
    title: 'Chair, Mentoring Committee for Young Lawyers',
    organization: 'Body of Benchers (Appointed 2021)',
    current: true,
  },
  {
    title: 'Former Chairman',
    organization: 'Chartered Institute of Arbitrators (UK), Abuja Chapter',
    current: false,
  },
  {
    title: 'Pioneer Chairman',
    organization: 'Nigerian Bar Association Section on Public Interest and Development Law (SPIDEL)',
    current: false,
  },
  {
    title: 'Former Chairman',
    organization: 'Nigerian Bar Association, Abuja Branch',
    current: false,
  },
  {
    title: 'Former Federal Commissioner',
    organization: 'Infrastructure Concession Regulatory Commission (ICRC)',
    current: false,
  },
  {
    title: 'Former Governing Council Member',
    organization: 'University of Benin',
    current: false,
  },
];

// Real Achievements/Honours from research
const achievements = [
  {
    title: 'Senior Advocate of Nigeria (SAN)',
    description: 'The highest professional rank in the Nigerian legal profession. First of the 1986 Nigerian Law School set to be so honoured.',
    year: '1998',
  },
  {
    title: 'Officer of the Federal Republic (OFR)',
    description: 'National honour bestowed by the Federal Republic of Nigeria for outstanding service to the nation.',
    year: '2014',
  },
  {
    title: 'Member of the Federal Republic (MFR)',
    description: 'National honour for distinguished contributions to Nigeria.',
    year: '2004',
  },
  {
    title: 'Fellow, Nigerian Institute of Advanced Legal Studies (FNIALS)',
    description: 'Recognition for contributions to legal education and advancement of Nigerian jurisprudence.',
    year: '-',
  },
  {
    title: 'Chartered Arbitrator (FCIArb, UK)',
    description: 'Fellow of the Chartered Institute of Arbitrators. Listed in Who\'s Who Legal as an arbitration expert.',
    year: '-',
  },
  {
    title: 'Life Bencher',
    description: 'Permanent member of the Body of Benchers, the apex regulatory body for the Nigerian legal profession.',
    year: '-',
  },
  {
    title: 'Band One Litigation Lawyer',
    description: 'Ranked in Chambers and Partners as a leading litigation practitioner.',
    year: 'Current',
  },
  {
    title: 'CEDR Accredited Mediator',
    description: 'Accredited by the Centre for Effective Dispute Resolution, England.',
    year: '-',
  },
];

// Real Key Appointments from research
const keyAppointments = [
  'Lead Counsel to the Independent National Electoral Commission (INEC)',
  'Lead Counsel to major political parties in electoral matters',
  'External Solicitor to several commercial and development banks',
  'Adviser to multinational corporations',
  'Legal Consultant to Bureau of Public Enterprises & National Council on Privatization',
  'Appointed Liquidator for Power Holding Company of Nigeria (PHCN)',
  'Appointed Liquidator for Security Assurance Plc',
  'Appointed Receiver by GTBank in significant loan recovery case (2019)',
  'SEC-Registered Capital Market Consultant',
  'Chairman, EFCC Legal Team',
  'Chairman, Presidential National Working Group on Rome Statute Domestication in Nigeria',
  'Expert Witness in international litigation in France (2015)',
];

export default function About() {
  return (
    <div className="min-h-screen bg-[var(--dark-900)]">
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--dark-800)] to-[var(--dark-900)]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--gold-400)]/5 to-transparent" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Section */}
            <FadeIn direction="left">
              <div className="relative">
                <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-[var(--dark-700)] to-[var(--dark-600)] border border-[var(--dark-500)] overflow-hidden">
                  <img
                    src="/assets/gallery/jkg-library-portrait.jpg"
                    alt="Chief Joe-Kyari Gadzama, SAN"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                {/* Decorative Frame */}
                <div className="absolute -inset-4 border-2 border-[var(--gold-400)]/20 rounded-3xl pointer-events-none" />
              </div>
            </FadeIn>

            {/* Content Section */}
            <FadeIn direction="right" delay={0.2}>
              <div>
                <p className="text-[var(--gold-400)] uppercase tracking-widest text-sm mb-4">
                  About
                </p>
                <h1
                  className="text-4xl md:text-5xl font-bold mb-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Chief Joe-Kyari Gadzama
                </h1>
                <p className="text-xl text-[var(--gold-400)] mb-2" style={{ fontFamily: 'var(--font-body)' }}>
                  OFR • MFR • SAN • FNIALS • FICMC • DipICArb • FCIArb • FNICArb
                </p>
                <p className="text-lg text-[var(--cream)] opacity-70 mb-6">
                  Chartered Arbitrator • Of Lincoln's Inn • Life Bencher • CEDR Accredited Mediator
                </p>
                <div className="gold-line mb-6" />
                <p className="text-lg text-[var(--cream)] opacity-80 leading-relaxed mb-6">
                  Chief Joe-Kyari Gadzama, SAN, fondly known as <strong>'J-K'</strong>, is the founder and
                  principal partner of <strong>J-K Gadzama LLP</strong>. He is a seasoned Litigation and
                  Commercial Lawyer, and an internationally respected Arbitrator, Scholar, Author, and Publisher.
                </p>
                <p className="text-lg text-[var(--cream)] opacity-80 leading-relaxed">
                  Listed in <strong>Who's Who Nigeria 2016</strong> and ranked as a <strong>Band One
                    Litigation Lawyer in Chambers and Partners</strong>, he continues to shape Nigerian
                  jurisprudence through landmark cases and legal scholarship.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-24 bg-[var(--dark-800)]">
        <div className="max-w-4xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Education & Academic Qualifications
            </h2>
            <div className="gold-line gold-line-center" />
          </motion.div>

          {/* Education Timeline */}
          <div className="space-y-6">
            {education.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-6 p-6 rounded-xl bg-[var(--dark-700)] border border-[var(--dark-600)] hover:border-[var(--gold-400)] transition-colors"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-12 h-12 flex-shrink-0 rounded-lg bg-gradient-to-br from-[var(--gold-400)] to-[var(--gold-600)] flex items-center justify-center text-[var(--dark-900)]">
                  <item.icon />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[var(--gold-400)] font-bold">{item.year}</span>
                    <span className="text-[var(--cream)] opacity-50">•</span>
                    <span className="text-[var(--cream)] opacity-60 text-sm">{item.institution}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--cream)]">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline Section */}
      <section className="py-24 bg-[var(--dark-900)]">
        <div className="max-w-4xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Career Milestones
            </h2>
            <div className="gold-line gold-line-center" />
            <p className="text-lg text-[var(--cream)] opacity-80 max-w-2xl mx-auto mt-4">
              Over 38 years of legal excellence and distinguished service to Nigeria's judicial system.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--gold-400)] via-[var(--gold-500)] to-[var(--gold-600)]" />

            {/* Timeline Items */}
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className="bg-[var(--dark-800)] border border-[var(--dark-600)] rounded-xl p-6 hover:border-[var(--gold-400)] transition-colors">
                    <span className="text-[var(--gold-400)] font-bold text-lg">{item.year}</span>
                    <h3 className="text-xl font-semibold text-[var(--cream)] mt-2 mb-2">{item.title}</h3>
                    <p className="text-[var(--cream)] opacity-70">{item.description}</p>
                  </div>
                </div>

                {/* Icon */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 md:w-12 md:h-12 rounded-full bg-[var(--gold-400)] flex items-center justify-center text-[var(--dark-900)]">
                  <item.icon className="text-sm md:text-lg" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-24 bg-[var(--dark-800)]">
        <div className="max-w-6xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Honours & Recognition
            </h2>
            <div className="gold-line gold-line-center" />
            <p className="text-lg text-[var(--cream)] opacity-80 max-w-2xl mx-auto mt-4">
              Recognition from the highest echelons of the Nigerian legal profession and government.
            </p>
          </motion.div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="bg-[var(--dark-700)] border border-[var(--dark-600)] rounded-xl p-6 hover:border-[var(--gold-400)] transition-all duration-300 hover:-translate-y-2"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <FaTrophy className="text-[var(--gold-400)] text-xl" />
                  {achievement.year !== '-' && (
                    <span className="text-sm text-[var(--cream)] opacity-50">{achievement.year}</span>
                  )}
                </div>
                <h3 className="text-md font-semibold text-[var(--gold-400)] mb-2">{achievement.title}</h3>
                <p className="text-[var(--cream)] opacity-70 text-sm leading-relaxed">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Appointments Section */}
      <section className="py-24 bg-[var(--dark-900)]">
        <div className="max-w-5xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Key Appointments & Engagements
            </h2>
            <div className="gold-line gold-line-center" />
          </motion.div>

          {/* Appointments List */}
          <div className="grid md:grid-cols-2 gap-4">
            {keyAppointments.map((appointment, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg bg-[var(--dark-800)] border border-[var(--dark-700)] hover:border-[var(--gold-400)] transition-colors"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <FaBriefcase className="text-[var(--gold-400)] text-lg flex-shrink-0 mt-1" />
                <p className="text-[var(--cream)] opacity-80 text-sm">{appointment}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Positions Section */}
      <section className="py-24 bg-[var(--dark-800)]">
        <div className="max-w-5xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Leadership Positions
            </h2>
            <div className="gold-line gold-line-center" />
          </motion.div>

          {/* Leadership Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {leadershipPositions.map((position, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-xl bg-[var(--dark-700)] border border-[var(--dark-600)] hover:border-[var(--gold-400)] transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--gold-400)] mb-1">{position.title}</h3>
                    <p className="text-[var(--cream)] opacity-70 text-sm">{position.organization}</p>
                  </div>
                  {position.current && (
                    <span className="px-2 py-1 rounded text-xs font-medium bg-green-500/20 text-green-400">
                      Current
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Associations Section */}
      <section className="py-24 bg-[var(--dark-900)]">
        <div className="max-w-5xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Professional Associations
            </h2>
            <div className="gold-line gold-line-center" />
          </motion.div>

          {/* Associations Grid */}
          <div className="flex flex-wrap justify-center gap-3">
            {professionalAssociations.map((org, index) => (
              <motion.div
                key={index}
                className="px-4 py-2 rounded-lg bg-[var(--dark-800)] border border-[var(--dark-700)] text-[var(--cream)] opacity-80 text-sm hover:border-[var(--gold-400)] hover:text-[var(--gold-400)] transition-all"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
              >
                {org}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Section */}
      <section className="py-24 bg-[var(--dark-800)]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Personal Life
            </h2>
            <div className="gold-line gold-line-center" />
            <p className="text-lg text-[var(--cream)] opacity-80 leading-relaxed mt-6">
              A dedicated family man, Chief Gadzama is married to <strong>Christine</strong> and is
              blessed with <strong>6 children</strong>, 2 of whom (Madu & Lamar) are lawyers following
              in his distinguished footsteps. He also has 2 step-children and 2 grandchildren.
            </p>
            <p className="text-lg text-[var(--cream)] opacity-70 leading-relaxed mt-4">
              In his leisure time, he enjoys <em>reading, traveling, chess, badminton, golfing,
                hiking, swimming, and fishing</em>.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}