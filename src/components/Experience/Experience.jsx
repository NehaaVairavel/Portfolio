import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBriefcase, FiCheckCircle } from 'react-icons/fi';
import { experienceData } from '../../data/portfolioData';
import './Experience.css';

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="experience" id="experience" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="badge badge-primary">Experience</span>
          <h2 className="section-title">
            My Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subtitle">
            A track record of delivering real-world solutions across freelance and personal projects.
          </p>
          <div className="section-divider" />
        </motion.div>

        <div className="experience-layout">
          {/* Sidebar */}
          <motion.aside
            className="experience-sidebar"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="experience-sidebar-card">
              <p className="exp-sidebar-title">Experience Type</p>
              <div className="exp-type-filter">
                {['All', 'Freelance', 'Academic'].map((type) => (
                  <button key={type} className={`exp-type-btn ${type === 'All' ? 'active' : ''}`}>
                    <span className="exp-type-dot" />
                    {type}
                  </button>
                ))}
              </div>
              <div className="exp-summary-box">
                <p className="exp-summary-label">Quick Summary</p>
                <p className="exp-summary-text">
                  2+ years of hands-on experience building full-stack web apps and AI systems across
                  freelance engagements and personal projects.
                </p>
              </div>
            </div>
          </motion.aside>

          {/* Timeline */}
          <div className="experience-timeline">
            {experienceData.map((exp, i) => (
              <motion.div
                key={exp.id}
                className="exp-item"
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                id={`experience-item-${exp.id}`}
              >
                {/* Dot */}
                <div className="exp-dot-wrap">
                  <div className="exp-dot">
                    <FiBriefcase />
                  </div>
                </div>

                {/* Card */}
                <div className="exp-card">
                  <div className="exp-card-header">
                    <div>
                      <div className="exp-role">{exp.role}</div>
                      <div className="exp-company">{exp.company}</div>
                    </div>
                    <div className="exp-meta">
                      <span className="exp-period-badge">{exp.period}</span>
                      <span className="exp-type-badge">{exp.type}</span>
                    </div>
                  </div>

                  <p className="exp-description">{exp.description}</p>

                  <div className="exp-achievements">
                    {exp.achievements.map((ach) => (
                      <div className="exp-achievement" key={ach}>
                        <span className="achievement-bullet">
                          <FiCheckCircle />
                        </span>
                        {ach}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Future placeholder */}
            <motion.div
              className="exp-item"
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="exp-dot-wrap">
                <div className="exp-dot" style={{ background: 'rgba(127,29,29,0.15)', color: 'var(--primary)', boxShadow: 'none', border: '2px dashed rgba(127,29,29,0.3)' }}>
                  ✨
                </div>
              </div>
              <div className="exp-card" style={{ borderStyle: 'dashed', background: 'rgba(127,29,29,0.02)' }}>
                <div className="exp-role" style={{ color: 'var(--text-secondary)' }}>Your Company Name Here</div>
                <div className="exp-company" style={{ color: 'var(--accent)' }}>Open to Opportunities</div>
                <p className="exp-description" style={{ marginTop: '10px' }}>
                  Looking for exciting full-time or freelance roles in Full Stack Development and AI/ML.
                  Let's build something impactful together! 🚀
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
