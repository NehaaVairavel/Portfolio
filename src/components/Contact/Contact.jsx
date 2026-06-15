import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  FiMail, FiGithub, FiLinkedin, FiMapPin,
  FiSend, FiCheckCircle, FiArrowRight
} from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import './Contact.css';

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
  };

  const contactMethods = [
    {
      icon: <FiMail />,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: <FiGithub />,
      label: 'GitHub',
      value: 'github.com/nehaa',
      href: personalInfo.github,
    },
    {
      icon: <FiLinkedin />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/nehaa',
      href: personalInfo.linkedin,
    },
    {
      icon: <FiMapPin />,
      label: 'Location',
      value: 'India · Open to Remote',
      href: null,
    },
  ];

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="badge badge-primary">Contact</span>
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind, or just want to chat? I'd love to hear from you.
          </p>
          <div className="section-divider" />
        </motion.div>

        <div className="contact-grid">
          {/* ─── Left: Info ─── */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="contact-tagline">
              Whether you're looking for a skilled Full Stack Developer, an AI/ML collaborator, or
              a dedicated freelancer — I'm ready to bring your ideas to life with clean code and
              creative problem-solving.
            </p>

            <div className="contact-methods">
              {contactMethods.map((m) =>
                m.href ? (
                  <motion.a
                    key={m.label}
                    href={m.href}
                    target={m.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="contact-method"
                    whileHover={{ x: 4 }}
                    id={`contact-method-${m.label.toLowerCase()}`}
                  >
                    <div className="contact-method-icon">{m.icon}</div>
                    <div>
                      <div className="contact-method-label">{m.label}</div>
                      <div className="contact-method-value">{m.value}</div>
                    </div>
                    <FiArrowRight className="contact-method-arrow" />
                  </motion.a>
                ) : (
                  <div key={m.label} className="contact-method" style={{ cursor: 'default' }}>
                    <div className="contact-method-icon">{m.icon}</div>
                    <div>
                      <div className="contact-method-label">{m.label}</div>
                      <div className="contact-method-value">{m.value}</div>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="contact-socials">
              <span className="contact-socials-label">Also find me on</span>
              <div className="contact-social-row">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-social-btn" id="contact-social-github">
                  <FiGithub /> GitHub
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-social-btn" id="contact-social-linkedin">
                  <FiLinkedin /> LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* ─── Right: Form ─── */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  className="form-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-success-icon"><FiCheckCircle /></div>
                  <h3 className="form-success-title">Message Sent! 🎉</h3>
                  <p className="form-success-text">
                    Thanks for reaching out, {formData.name}! I'll get back to you within 24 hours.
                  </p>
                  <motion.button
                    className="btn btn-outline"
                    onClick={() => { setSent(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    id="contact-send-another"
                  >
                    Send Another
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3 className="contact-form-title">Send a Message</h3>
                  <p className="contact-form-subtitle">
                    Fill out the form and I'll respond as soon as possible.
                  </p>
                  <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-name">
                          Name <span>*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          className="form-input"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-email">
                          Email <span>*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          className="form-input"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-subject">Subject</label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        className="form-input"
                        placeholder="What's this about?"
                        value={formData.subject}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-message">
                        Message <span>*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        className="form-textarea"
                        placeholder="Tell me about your project or opportunity..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <motion.button
                      type="submit"
                      className="form-submit"
                      disabled={sending}
                      whileHover={{ scale: sending ? 1 : 1.02 }}
                      whileTap={{ scale: sending ? 1 : 0.97 }}
                      id="contact-submit-btn"
                    >
                      {sending ? (
                        <>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            style={{ display: 'inline-block' }}
                          >⏳</motion.span>
                          Sending…
                        </>
                      ) : (
                        <><FiSend /> Send Message</>
                      )}
                    </motion.button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
