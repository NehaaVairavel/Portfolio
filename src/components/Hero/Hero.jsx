import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiCode, FiCpu, FiZap } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import './Hero.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
};

const TypedTitle = ({ titles }) => {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = titles[idx];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIdx((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx, titles]);

  return (
    <div className="hero-titles">
      <span className="hero-title-prefix">I am a</span>
      <span className="hero-title-text">
        {displayed}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
        >|</motion.span>
      </span>
    </div>
  );
};

const floatAnimation = (delay = 0) => ({
  animate: {
    y: [-8, 8, -8],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay },
  },
});

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      {/* Background */}
      <div className="hero-bg-orb hero-bg-orb-1" />
      <div className="hero-bg-orb hero-bg-orb-2" />
      <div className="hero-bg-dots" />

      <div className="container">
        <motion.div
          className="hero-grid"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          {/* ─── Left: Content ─── */}
          <div className="hero-content">
            <motion.div className="hero-badge" variants={fadeUp}>
              <span className="hero-badge-dot" />
              <span className="hero-badge-text">Available for Opportunities</span>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="hero-greeting">{personalInfo.greeting}</p>
              <h1 className="hero-name">
                Nehaa{' '}
                <span className="name-gradient">Vairavel</span>
              </h1>
            </motion.div>

            <motion.div variants={fadeUp}>
              <TypedTitle titles={personalInfo.titles} />
            </motion.div>

            <motion.p className="hero-description" variants={fadeUp}>
              {personalInfo.description}
            </motion.p>

            {/* Stats */}
            <motion.div className="hero-stats" variants={fadeUp}>
              {[
                { num: '10+', label: 'Projects' },
                { num: '99.64%', label: 'ML Accuracy' },
                { num: '2+', label: 'Yrs Experience' },
              ].map((s) => (
                <div className="hero-stat" key={s.label}>
                  <span className="hero-stat-num">{s.num}</span>
                  <span className="hero-stat-label">{s.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div className="hero-actions" variants={fadeUp}>
              <motion.button
                className="btn btn-primary"
                onClick={scrollToProjects}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                id="hero-view-projects"
              >
                View Projects
                <FiArrowDown />
              </motion.button>
              <motion.button
                className="btn btn-outline"
                onClick={scrollToContact}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                id="hero-contact-me"
              >
                Contact Me
                <FiMail />
              </motion.button>
            </motion.div>

            {/* Social */}
            <motion.div className="hero-social" variants={fadeUp}>
              <span className="hero-social-label">Find me on</span>
              <div className="hero-social-links">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="GitHub"
                  id="hero-social-github"
                >
                  <FiGithub />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label="LinkedIn"
                  id="hero-social-linkedin"
                >
                  <FiLinkedin />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="social-icon-btn"
                  aria-label="Email"
                  id="hero-social-email"
                >
                  <FiMail />
                </a>
              </div>
            </motion.div>
          </div>

          {/* ─── Right: Illustration ─── */}
          <motion.div
            className="hero-visual"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
          >
            <div className="hero-illustration">
              <div className="hero-avatar-ring">
                <div className="ring-outer" />
                <div className="ring-inner" />
                <div className="avatar-core">
                  <span className="avatar-initials">NV</span>
                </div>

                {/* Floating Card 1: ML Accuracy */}
                <motion.div
                  className="float-card float-card-1"
                  {...floatAnimation(0)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0, y: [-8, 8, -8] }}
                  transition={{ opacity: { delay: 0.6 }, x: { delay: 0.6 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
                >
                  <div className="float-icon float-icon-red">
                    <FiCpu />
                  </div>
                  <div>
                    <div className="float-card-title">99.64% Accuracy</div>
                    <div className="float-card-sub">Sign Language AI</div>
                  </div>
                </motion.div>

                {/* Floating Card 2: Full Stack */}
                <motion.div
                  className="float-card float-card-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0, y: [8, -8, 8] }}
                  transition={{ opacity: { delay: 0.8 }, x: { delay: 0.8 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 } }}
                >
                  <div className="float-icon float-icon-orange">
                    <FiCode />
                  </div>
                  <div>
                    <div className="float-card-title">Full Stack</div>
                    <div className="float-card-sub">React + Flask</div>
                  </div>
                </motion.div>

                {/* Floating Card 3: Available */}
                <motion.div
                  className="float-card float-card-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0, y: [-4, 10, -4] }}
                  transition={{ opacity: { delay: 1 }, x: { delay: 1 }, y: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 } }}
                >
                  <div className="float-icon float-icon-green">
                    <FiZap />
                  </div>
                  <div>
                    <div className="float-card-title">Open to Work</div>
                    <div className="float-card-sub">India · Remote</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero-scroll"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
