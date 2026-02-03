// src/pages/Cases.jsx
// Notable Cases page with real case information from J-K Gadzama LLP
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaHandshake, FaFilter, FaTimes, FaGavel, FaBuilding, FaUniversity } from 'react-icons/fa';
import { FadeIn } from '../components/AnimatedText';

import { INITIAL_MOCK_CASES } from '../data/mockData';

// Real specific researched cases are now loaded from centralized data
const allCases = INITIAL_MOCK_CASES;

import { useContent } from '../hooks/useContent';

const categories = ['All', 'Electoral', 'Corporate', 'Banking', 'International', 'Constitutional', 'Criminal', 'Regulatory', 'Privatization'];

export default function Cases() {
  const [filter, setFilter] = useState('All');
  const [selectedCase, setSelectedCase] = useState(null);

  // Use CMS content
  const { data: casesData, loading } = useContent('cases', allCases);

  const filteredCases = filter === 'All'
    ? casesData
    : casesData.filter(c => c.type === filter);

  const getOutcomeColor = (outcome) => {
    if (outcome.includes('Appointed') || outcome.includes('Lead Counsel')) return 'bg-green-500/20 text-green-400';
    if (outcome.includes('Chairman') || outcome.includes('Commissioner')) return 'bg-blue-500/20 text-blue-400';
    if (outcome.includes('Expert') || outcome.includes('Adviser')) return 'bg-purple-500/20 text-purple-400';
    return 'bg-[var(--gold-400)]/20 text-[var(--gold-400)]';
  };

  return (
    <div className="min-h-screen bg-[var(--dark-900)]">
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--dark-800)] to-[var(--dark-900)]" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <p className="text-[var(--gold-400)] uppercase tracking-widest text-sm mb-4">
              Our Track Record
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Notable Cases & Appointments
            </h1>
            <div className="gold-line gold-line-center" />
            <p className="text-lg text-[var(--cream)] opacity-80 max-w-2xl mx-auto mt-6">
              A distinguished record of landmark legal engagements spanning electoral law,
              corporate restructuring, international litigation, and regulatory matters at
              the highest levels of Nigerian and international practice.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-[var(--dark-800)] sticky top-0 md:top-16 lg:top-0 z-30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <FaFilter className="text-[var(--gold-400)] flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-all whitespace-nowrap ${filter === category
                  ? 'bg-[var(--gold-400)] text-[var(--dark-900)]'
                  : 'bg-[var(--dark-600)] text-[var(--cream)] opacity-80 hover:opacity-100 hover:bg-[var(--dark-500)]'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="py-16 bg-[var(--dark-900)]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredCases.map((caseItem, index) => (
                <motion.div
                  key={caseItem.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-[var(--dark-800)] border border-[var(--dark-600)] rounded-xl p-6 hover:border-[var(--gold-400)] transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedCase(caseItem)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-xs text-[var(--cream)] opacity-50 uppercase tracking-wider">
                        {caseItem.year} • {caseItem.type}
                      </span>
                      <h3 className="text-lg font-semibold text-[var(--gold-400)] mt-1 group-hover:text-[var(--gold-300)] transition-colors">
                        {caseItem.title}
                      </h3>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium flex-shrink-0 ${getOutcomeColor(caseItem.outcome)}`}>
                      {caseItem.outcome}
                    </span>
                  </div>

                  {/* Court */}
                  <p className="text-sm text-[var(--cream)] opacity-60 mb-3">
                    {caseItem.court}
                  </p>

                  {/* Description */}
                  <p className="text-[var(--cream)] opacity-70 text-sm line-clamp-2">
                    {caseItem.description}
                  </p>

                  {/* Read More Link */}
                  <p className="text-[var(--gold-400)] text-sm mt-4 group-hover:underline">
                    Read full case details →
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Case Detail Modal */}
      <AnimatePresence>
        {selectedCase && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCase(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-2xl md:w-full bg-[var(--dark-800)] border border-[var(--dark-600)] rounded-2xl p-8 z-50 overflow-y-auto max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCase(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[var(--dark-700)] flex items-center justify-center text-[var(--cream)] hover:bg-[var(--dark-600)] transition-colors"
              >
                <FaTimes />
              </button>

              {/* Content */}
              <div className="pr-8">
                <span className="text-xs text-[var(--cream)] opacity-50 uppercase tracking-wider">
                  {selectedCase.year} • {selectedCase.type}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-[var(--gold-400)] mt-2 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                  {selectedCase.title}
                </h2>

                <div className="flex items-center gap-4 mb-6">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getOutcomeColor(selectedCase.outcome)}`}>
                    {selectedCase.outcome}
                  </span>
                  <span className="text-[var(--cream)] opacity-60">
                    {selectedCase.court}
                  </span>
                </div>

                <div className="gold-line mb-6" />

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--cream)] mb-2">Case Summary</h3>
                    <p className="text-[var(--cream)] opacity-80 leading-relaxed">
                      {selectedCase.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[var(--cream)] mb-2">Impact & Significance</h3>
                    <p className="text-[var(--cream)] opacity-80 leading-relaxed">
                      {selectedCase.impact}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Additional Context Section */}
      <section className="py-24 bg-[var(--dark-800)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              International Recognition
            </h2>
            <div className="gold-line gold-line-center" />
            <p className="text-lg text-[var(--cream)] opacity-80 mt-6 leading-relaxed">
              Chief Gadzama's legal expertise has been sought internationally, including providing
              expert testimony in litigation involving major aircraft manufacturers in France. He is
              listed in <strong>Who's Who Legal</strong> as an arbitration expert and ranked as a
              <strong> Band One Litigation Lawyer in Chambers and Partners</strong>.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}