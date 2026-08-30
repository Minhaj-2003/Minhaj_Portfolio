import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaPaperPlane, FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaCheckCircle, FaSpinner, FaPhone } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import Button from '../components/Button';
import { portfolioData } from '../data';
import ParticlesNetwork from '../components/ParticlesNetwork';

const Contact = () => {
  const { socials, phone, location } = portfolioData.personalInfo;
  const shouldReduceMotion = useReducedMotion();

  // Form states
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus('submitting');
    setErrorMessage('');

    // Prepare JSON payload for FormSubmit
    const payload = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
      _subject: `New Portfolio Message from ${formData.name}`,
      _template: 'box' // Formats the email content in a clean, rounded card/box template
    };

    // Submits directly via FormSubmit API to bypass PHP limitations on Vercel/static hosts
    fetch('https://formsubmit.co/ajax/mdmalam7061@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload),
    })
      .then(async (response) => {
        if (response.ok) {
          const data = await response.json();
          setStatus('success');
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => setStatus('idle'), 6000);
        } else {
          throw new Error('Something went wrong while sending the message. Please try again.');
        }
      })
      .catch((error) => {
        console.error('Mail submission error:', error);
        setErrorMessage(error.message || 'Failed to send message. Please check your network and try again.');
        setStatus('error');
        // Reset error state after 6 seconds so user can try again
        setTimeout(() => setStatus('idle'), 6000);
      });
  };

  return (
    <SectionWrapper id="contact" className="relative">
      {/* Interactive Connecting Particle Net Background */}
      <ParticlesNetwork particleCount={25} />
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight font-display text-slate-900 dark:text-white">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <div className="h-1.5 w-16 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info Sidebar Column (4 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100">
            Contact Information
          </h3>
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
            I am always open to discussing new development opportunities, design consultations, or open source contributions.
          </p>

          <div className="flex flex-col gap-5 mt-4">
            {/* Info Cards */}
            <Card className="flex items-center gap-4 p-5 hover:bg-slate-50/50 dark:hover:bg-darkBg-card/85" hoverEffect={false}>
              <div className="p-3.5 rounded-xl bg-brand-primary/10 text-brand-primary dark:text-brand-accent">
                <FaEnvelope className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email</div>
                <a href={`mailto:${socials.email}`} className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-brand-primary">
                  {socials.email}
                </a>
              </div>
            </Card>

            <Card className="flex items-center gap-4 p-5 hover:bg-slate-50/50 dark:hover:bg-darkBg-card/85" hoverEffect={false}>
              <div className="p-3.5 rounded-xl bg-brand-primary/10 text-brand-primary dark:text-brand-accent">
                <FaPhone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Phone</div>
                <a href={`tel:${phone}`} className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-brand-primary">
                  {phone}
                </a>
              </div>
            </Card>

            <Card className="flex items-center gap-4 p-5 hover:bg-slate-50/50 dark:hover:bg-darkBg-card/85" hoverEffect={false}>
              <div className="p-3.5 rounded-xl bg-brand-secondary/10 text-brand-secondary">
                <FaMapMarkerAlt className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Location</div>
                <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {location}
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Contact Form Column (7 cols) */}
        <div className="lg:col-span-7">
          <Card className="p-8 border border-slate-200 dark:border-white/5 bg-white dark:bg-darkBg-card/50" hoverEffect={false}>
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              
              {/* Form Status Banner */}
              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 flex items-center gap-3 text-sm font-medium"
                  >
                    <FaCheckCircle className="w-5 h-5 shrink-0" />
                    <span>Thank you! Your message has been sent successfully. I'll get back to you soon.</span>
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 flex items-center gap-3 text-sm font-medium"
                  >
                    <svg className="w-5 h-5 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>{errorMessage || "Oops! Something went wrong. Please try again later."}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-darkBg border text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-all ${
                    errors.name
                      ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : 'border-slate-200 dark:border-white/5 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20'
                  }`}
                  disabled={status === 'submitting'}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="text-xs text-red-500 mt-1.5 font-medium">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-darkBg border text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-all ${
                    errors.email
                      ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : 'border-slate-200 dark:border-white/5 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20'
                  }`}
                  disabled={status === 'submitting'}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="text-xs text-red-500 mt-1.5 font-medium">{errors.email}</p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell me about your project..."
                  className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-darkBg border text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none transition-all resize-none ${
                    errors.message
                      ? 'border-red-500 focus:ring-2 focus:ring-red-500/20'
                      : 'border-slate-200 dark:border-white/5 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20'
                  }`}
                  disabled={status === 'submitting'}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="text-xs text-red-500 mt-1.5 font-medium">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full flex justify-center items-center py-4"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <FaSpinner className="animate-spin mr-2 w-4 h-4" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="mr-2.5 w-4 h-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>

            </form>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
