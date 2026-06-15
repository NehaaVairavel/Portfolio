import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCode, FiCpu, FiStar, FiBriefcase, FiAward, FiDownload } from 'react-icons/fi';
import { aboutData } from '../../data/portfolioData';
import './About.css';

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] } },
});

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="about" id="about" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          <span className="badge badge-primary">About Me</span>
          <h2 className="section-title">
            Crafting Digital <span className="gradient-text">Experiences</span>
          </h2>
          <p className="section-subtitle">
            Passionate developer blending full-stack engineering with AI innovation to build products that matter.
          </p>
          <div className="section-divider" />
        </motion.div>

        <div className="about-grid">
          {/* ─── Left Visual ─── */}
          <motion.div
            className="about-visual"
            variants={fadeUp(0.1)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <div className="about-image-wrapper">
              <div className="about-card-main">
                <span className="about-initials-large">NV</span>
              </div>

              {/* Stat Card 1 */}
              <motion.div
                className="about-stat-card about-stat-card-1"
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <div className="about-stat-icon"><FiAward /></div>
                <div>
                  <div className="about-stat-num">10+</div>
                  <div className="about-stat-txt">Projects Built</div>
                </div>
              </motion.div>

              {/* Stat Card 2 */}
              <motion.div
                className="about-stat-card about-stat-card-2"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <div className="about-stat-icon"><FiCpu /></div>
                <div>
                  <div className="about-stat-num">99.64%</div>
                  <div className="about-stat-txt">ML Accuracy</div>
                </div>
              </motion.div>

              {/* Decorative dots */}
              <div className="about-deco-dots">
                {Array.from({ length: 16 }).map((_, i) => (
                  <span key={i} />
                ))}
              </div>
            </div>
          </motion.div>

          {/* ─── Right Content ─── */}
          <motion.div
            className="about-content"
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <div>
              <span className="badge badge-primary" style={{ marginBottom: '16px' }}>My Story</span>
              <h3 className="section-title" style={{ fontSize: '2rem', marginBottom: '20px' }}>
                Building with Purpose,<br />
                <span className="gradient-text">Driven by Curiosity</span>
              </h3>
            </div>

            <div className="about-text">
              <p>{aboutData.bio}</p>
              <p>{aboutData.bio2}</p>
            </div>

            {/* Highlights */}
            <div className="about-highlights">
              {[
                { icon: <FiCode />, title: 'Full Stack Dev', sub: 'React + Flask + MongoDB' },
                { icon: <FiCpu />, title: 'AI & ML', sub: 'OpenCV, MediaPipe, DL' },
                { icon: <FiBriefcase />, title: 'Freelancer', sub: 'End-to-end delivery' },
                { icon: <FiStar />, title: 'Problem Solver', sub: 'Clean & scalable code' },
              ].map((item) => (
                <div className="about-highlight-item" key={item.title}>
                  <div className="highlight-icon">{item.icon}</div>
                  <div className="highlight-text">
                    <strong>{item.title}</strong>
                    <span>{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="about-cta">
              <motion.a
                href="#"
                className="btn btn-primary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                id="about-download-resume"
                onClick={(e) => { e.preventDefault(); document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                <FiDownload /> Download Resume
              </motion.a>
              <motion.button
                className="btn btn-outline"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                id="about-view-work"
              >
                View My Work
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          className="about-stats-row"
          variants={fadeUp(0.3)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          {aboutData.stats.map((stat) => (
            <div className="about-stats-item" key={stat.label}>
              <span className="about-stats-num">{stat.number}</span>
              <span className="about-stats-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
