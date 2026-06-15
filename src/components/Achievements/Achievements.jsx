import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiUsers, FiGithub, FiBriefcase, FiMail, FiArrowRight } from 'react-icons/fi';
import { achievementsData } from '../../data/portfolioData';
import './Achievements.css';

const iconMap = {
  FiAward: <FiAward />,
  FiUsers: <FiUsers />,
  FiGithub: <FiGithub />,
  FiBriefcase: <FiBriefcase />,
};

const Achievements = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="achievements" id="achievements" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="badge badge-primary">Achievements</span>
          <h2 className="section-title">
            Milestones & <span className="gradient-text">Recognition</span>
          </h2>
          <p className="section-subtitle">
            Key accomplishments that reflect my dedication to excellence and continuous growth.
          </p>
          <div className="section-divider" />
        </motion.div>

        {/* Cards Grid */}
        <div className="achievements-grid">
          {achievementsData.map((item, i) => (
            <motion.div
              key={item.id}
              className="achievement-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              id={`achievement-${item.id}`}
            >
              <div className="achievement-icon-wrap">
                {iconMap[item.icon]}
              </div>
              <div className="achievement-content">
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-desc">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          className="achievements-banner"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <div className="banner-text">
            <h3 className="banner-title">Let's Build Something Amazing Together</h3>
            <p className="banner-subtitle">
              Open to full-time roles, freelance projects, and exciting collaborations in
              Full Stack Development and AI/ML.
            </p>
          </div>
          <div className="banner-actions">
            <motion.button
              className="banner-btn-white"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              id="achievements-contact-btn"
            >
              <FiMail /> Get In Touch
            </motion.button>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="banner-btn-ghost"
              id="achievements-github-btn"
            >
              <FiGithub /> View GitHub <FiArrowRight />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
