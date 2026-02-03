// src/pages/Contact.jsx
// Contact page with real J-K Gadzama LLP contact information
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaGlobe, FaPaperPlane, FaCheck } from 'react-icons/fa';
import { FadeIn } from '../components/AnimatedText';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

// Real contact information from J-K Gadzama LLP
const contactInfo = {
  email: 'info@j-kgadzamallp.com',
  phone: '+234 9 460 3674',
  address: 'J-K Gadzama LLP\nPlot 1266 Ahmadu Bello Way\nCentral Business District\nAbuja, Nigeria',
  website: 'https://j-kgadzamallp.com',
  social: {
    linkedin: 'https://www.linkedin.com/company/j-k-gadzama-llp/',
    twitter: 'https://www.twitter.com/JKGadzamaLLP',
    facebook: 'https://www.facebook.com/JKGadzamallp/',
    instagram: 'https://www.instagram.com/jkgadzamallp/',
  },
};

const officeHours = [
  { day: 'Monday - Friday', hours: '8:00 AM - 5:00 PM' },
  { day: 'Saturday', hours: 'By Appointment' },
  { day: 'Sunday', hours: 'Closed' },
];

const inquiryTypes = [
  'General Inquiry',
  'Litigation Matter',
  'Election Petition',
  'Arbitration/Mediation',
  'Corporate/Commercial',
  'Capital Markets',
  'Project Finance',
  'Banking Matter',
  'Criminal Defense',
  'Other',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...formData,
        createdAt: serverTimestamp(),
        status: 'new',
      });
      setStatus({
        type: 'success',
        message: 'Your inquiry has been submitted successfully. We will respond within 24-48 hours.',
      });
      setFormData({ name: '', email: '', phone: '', inquiryType: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({
        type: 'error',
        message: 'There was an error submitting your inquiry. Please try again or contact us directly via email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--dark-900)]">
      {/* Hero Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--dark-800)] to-[var(--dark-900)]" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <p className="text-[var(--gold-400)] uppercase tracking-widest text-sm mb-6">
              Get in Touch
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Contact Us
            </h1>
            <div className="gold-line gold-line-center" />
            <p className="text-lg text-[var(--cream)] opacity-80 max-w-2xl mx-auto mt-8 font-light leading-relaxed">
              Schedule a consultation with J-K Gadzama LLP. Our team is ready to assist
              with your legal matters with the expertise and discretion you expect from
              a premier Nigerian law firm.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-24 bg-[var(--dark-900)]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10">
            {/* ... cards ... replaced content continues matching existing style but with gap-10 and larger container */}
            {/* Email Card */}
            <motion.a
              href={`mailto:${contactInfo.email}`}
              className="group p-8 rounded-xl bg-[var(--dark-800)] border border-[var(--dark-600)] hover:border-[var(--gold-400)] transition-all text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <div className="w-16 h-16 mx-auto rounded-xl bg-gradient-to-br from-[var(--gold-400)] to-[var(--gold-600)] flex items-center justify-center text-[var(--dark-900)] text-2xl mb-6 group-hover:scale-110 transition-transform">
                <FaEnvelope />
              </div>
              <h3 className="text-xl font-semibold text-[var(--gold-400)] mb-3">Email Us</h3>
              <p className="text-[var(--cream)] opacity-80">{contactInfo.email}</p>
            </motion.a>

            {/* Phone Card */}
            <motion.a
              href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
              className="group p-8 rounded-xl bg-[var(--dark-800)] border border-[var(--dark-600)] hover:border-[var(--gold-400)] transition-all text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-16 h-16 mx-auto rounded-xl bg-gradient-to-br from-[var(--gold-400)] to-[var(--gold-600)] flex items-center justify-center text-[var(--dark-900)] text-2xl mb-6 group-hover:scale-110 transition-transform">
                <FaPhone />
              </div>
              <h3 className="text-xl font-semibold text-[var(--gold-400)] mb-3">Call Us</h3>
              <p className="text-[var(--cream)] opacity-80">{contactInfo.phone}</p>
            </motion.a>

            {/* Address Card */}
            <motion.div
              className="group p-8 rounded-xl bg-[var(--dark-800)] border border-[var(--dark-600)] hover:border-[var(--gold-400)] transition-all text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-16 h-16 mx-auto rounded-xl bg-gradient-to-br from-[var(--gold-400)] to-[var(--gold-600)] flex items-center justify-center text-[var(--dark-900)] text-2xl mb-6 group-hover:scale-110 transition-transform">
                <FaMapMarkerAlt />
              </div>
              <h3 className="text-xl font-semibold text-[var(--gold-400)] mb-3">Visit Us</h3>
              <p className="text-[var(--cream)] opacity-80 whitespace-pre-line text-sm leading-relaxed">
                {contactInfo.address}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24 bg-[var(--dark-800)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                Send an Inquiry
              </h2>
              <div className="gold-line mb-8" />
              <p className="text-[var(--cream)] opacity-80 mb-10 text-lg">
                Complete the form below and our team will respond within 24-48 hours.
                All inquiries are treated with strict confidentiality.
              </p>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--cream)] opacity-80 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="Your full name"
                  />
                </div>

                {/* Email & Phone Row */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[var(--cream)] opacity-80 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[var(--cream)] opacity-80 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input"
                      placeholder="+234 XXX XXX XXXX"
                    />
                  </div>
                </div>

                {/* Inquiry Type */}
                <div>
                  <label htmlFor="inquiryType" className="block text-sm font-medium text-[var(--cream)] opacity-80 mb-2">
                    Type of Inquiry *
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    required
                    className="input"
                  >
                    <option value="">Select an inquiry type</option>
                    {inquiryTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--cream)] opacity-80 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="input resize-none"
                    placeholder="Please describe your legal matter briefly..."
                  />
                </div>

                {/* Status Message */}
                {status.message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg ${status.type === 'success'
                      ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                      : 'bg-red-500/10 border border-red-500/30 text-red-400'
                      }`}
                  >
                    <div className="flex items-center gap-2">
                      {status.type === 'success' ? <FaCheck /> : null}
                      {status.message}
                    </div>
                  </motion.div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn w-full flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[var(--dark-900)] border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane />
                      Submit Inquiry
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Right Column - Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {/* Office Hours */}
              <div className="mb-12">
                <h3 className="text-xl font-semibold text-[var(--gold-400)] mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                  Office Hours
                </h3>
                <div className="bg-[var(--dark-700)] rounded-xl p-8 border border-[var(--dark-600)]">
                  {officeHours.map((item, index) => (
                    <div key={index} className="flex justify-between py-4 border-b border-[var(--dark-600)] last:border-0 border-opacity-50">
                      <span className="text-[var(--cream)] opacity-80">{item.day}</span>
                      <span className="text-[var(--gold-400)] font-medium">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Website */}
              <div className="mb-12">
                <h3 className="text-xl font-semibold text-[var(--gold-400)] mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                  Firm Website
                </h3>
                <a
                  href={contactInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-6 rounded-xl bg-[var(--dark-700)] border border-[var(--dark-600)] hover:border-[var(--gold-400)] transition-colors"
                >
                  <FaGlobe className="text-[var(--gold-400)] text-2xl" />
                  <span className="text-[var(--cream)] text-lg">j-kgadzamallp.com</span>
                </a>
              </div>

              {/* Social Media */}
              <div className="mb-12">
                <h3 className="text-xl font-semibold text-[var(--gold-400)] mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                  Connect With Us
                </h3>
                <div className="flex gap-4">
                  {[
                    { icon: FaLinkedin, url: contactInfo.social.linkedin },
                    { icon: FaTwitter, url: contactInfo.social.twitter },
                    { icon: FaFacebook, url: contactInfo.social.facebook },
                    { icon: FaInstagram, url: contactInfo.social.instagram },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-xl bg-[var(--dark-700)] border border-[var(--dark-600)] flex items-center justify-center text-[var(--cream)] hover:border-[var(--gold-400)] hover:text-[var(--gold-400)] transition-all hover:-translate-y-1"
                    >
                      <social.icon className="text-xl" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Chief Gadzama LinkedIn */}
              <div>
                <h3 className="text-xl font-semibold text-[var(--gold-400)] mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                  Chief Gadzama
                </h3>
                <a
                  href="https://ng.linkedin.com/in/joe-kyari-gadzama-san-a4748227"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-6 rounded-xl bg-[var(--dark-700)] border border-[var(--dark-600)] hover:border-[var(--gold-400)] transition-colors"
                >
                  <FaLinkedin className="text-[var(--gold-400)] text-2xl" />
                  <span className="text-[var(--cream)] text-lg">Connect on LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-24 bg-[var(--dark-900)]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="rounded-2xl overflow-hidden border border-[var(--dark-600)]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-[16/6] bg-[var(--dark-800)] flex items-center justify-center">
              <div className="text-center">
                <FaMapMarkerAlt className="text-[var(--gold-400)] text-5xl mx-auto mb-6" />
                <p className="text-[var(--cream)] font-semibold text-2xl mb-3">
                  J-K Gadzama LLP
                </p>
                <p className="text-[var(--cream)] opacity-60 text-lg">
                  Plot 1266 Ahmadu Bello Way, Central Business District, Abuja
                </p>
                <a
                  href="https://maps.google.com/?q=J-K+Gadzama+LLP+Abuja"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--gold-400)] mt-6 hover:underline text-lg"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Confidentiality Notice */}
      <section className="py-12 bg-[var(--dark-800)] border-t border-[var(--dark-700)]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-[var(--cream)] opacity-60 text-sm leading-relaxed">
            <strong className="text-[var(--gold-400)]">Confidentiality Notice:</strong> All communications
            with J-K Gadzama LLP are treated with the utmost confidentiality in accordance with the
            rules of professional conduct governing the legal profession in Nigeria.
          </p>
        </div>
      </section>
    </div>
  );
}