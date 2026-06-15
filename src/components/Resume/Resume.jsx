import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiDownload, FiEye, FiMapPin, FiMail, FiGithub, FiLinkedin, FiUser, FiCode, FiBriefcase } from 'react-icons/fi';
import './Resume.css';

const Resume = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="resume" id="resume" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="badge badge-primary">Resume</span>
          <h2 className="section-title">
            My <span className="gradient-text">Curriculum Vitae</span>
          </h2>
          <p className="section-subtitle">
            A snapshot of my education, experience, and skills — download or view the full PDF.
          </p>
          <div className="section-divider" />
        </motion.div>

        <div className="resume-layout">
          {/* Resume Preview */}
          <motion.div
            className="resume-preview"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            id="resume-preview-card"
          >
            {/* Browser bar */}
            <div className="resume-preview-header">
              <div className="resume-preview-dots">
                <span className="preview-dot" />
                <span className="preview-dot" />
                <span className="preview-dot" />
              </div>
              <span className="resume-preview-title">nehaa-vairavel-resume.pdf</span>
              <div />
            </div>

            <div className="resume-preview-body">
              {/* Header */}
              <div className="resume-section">
                <div className="resume-name-block">
                  <div className="resume-avatar">NV</div>
                  <div>
                    <div className="resume-person-name">Nehaa Vairavel</div>
                    <div className="resume-person-title">Full Stack Developer · AI & ML Enthusiast</div>
                  </div>
                </div>
                <div className="resume-contact-row">
                  {[
                    { icon: <FiMail />, label: 'nehaa@example.com' },
                    { icon: <FiMapPin />, label: 'India' },
                    { icon: <FiGithub />, label: 'github.com/nehaa' },
                    { icon: <FiLinkedin />, label: 'linkedin.com/in/nehaa' },
                  ].map((c) => (
                    <span className="resume-contact-chip" key={c.label}>
                      {c.icon} {c.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="resume-section">
                <div className="resume-section-label">Technical Skills</div>
                <div className="resume-skills-chips">
                  {['React JS', 'Flask', 'MongoDB', 'Python', 'JavaScript', 'Java', 'OpenCV', 'MediaPipe', 'MySQL', 'Git', 'REST APIs', 'Machine Learning'].map((s) => (
                    <span className="resume-skill-chip" key={s}>{s}</span>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="resume-section">
                <div className="resume-section-label">Experience</div>
                <div className="resume-exp-item">
                  <div>
                    <div className="resume-exp-role">Freelance Full Stack Developer</div>
                    <div className="resume-exp-company">Self-Employed · Remote</div>
                  </div>
                  <span className="resume-exp-period">2023 – Present</span>
                </div>
              </div>

              {/* Projects */}
              <div className="resume-section">
                <div className="resume-section-label">Featured Projects</div>
                {[
                  { name: 'Virtual Mandi', tech: 'React, Flask, MongoDB, Cloudinary' },
                  { name: 'Sign Language Recognition', tech: 'Python, OpenCV, MediaPipe, ML' },
                ].map((p) => (
                  <div className="resume-exp-item" key={p.name}>
                    <div>
                      <div className="resume-exp-role">{p.name}</div>
                      <div className="resume-exp-company">{p.tech}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div className="resume-section">
                <div className="resume-section-label">Education</div>
                <div className="resume-exp-item">
                  <div>
                    <div className="resume-exp-role">B.E. / B.Tech – Computer Science</div>
                    <div className="resume-exp-company">University · India</div>
                  </div>
                  <span className="resume-exp-period">2021 – 2025</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="resume-sidebar"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Download Card */}
            <div className="resume-action-card">
              <div className="resume-action-title">Download Resume</div>
              <p className="resume-action-desc">
                Get the full version of my resume in PDF format — ready for sharing with recruiters and teams.
              </p>
              <motion.a
                href="#"
                className="resume-action-btn resume-btn-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                id="resume-download-btn"
                onClick={(e) => e.preventDefault()}
              >
                <FiDownload /> Download PDF
              </motion.a>
              <motion.a
                href="#"
                className="resume-action-btn resume-btn-outline"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                id="resume-view-btn"
                onClick={(e) => e.preventDefault()}
              >
                <FiEye /> Preview Online
              </motion.a>
            </div>

            {/* Info Card */}
            <div className="resume-action-card">
              <div className="resume-action-title" style={{ marginBottom: '16px' }}>Quick Info</div>
              <div className="resume-info-list">
                {[
                  { icon: <FiUser />, label: 'Full Name', value: 'Nehaa Vairavel' },
                  { icon: <FiCode />, label: 'Role', value: 'Full Stack + AI/ML' },
                  { icon: <FiBriefcase />, label: 'Experience', value: '2+ Years' },
                  { icon: <FiMapPin />, label: 'Location', value: 'India · Remote OK' },
                  { icon: <FiMail />, label: 'Availability', value: 'Immediate' },
                ].map((item) => (
                  <div className="resume-info-item" key={item.label}>
                    <div className="resume-info-icon">{item.icon}</div>
                    <div>
                      <div className="resume-info-label">{item.label}</div>
                      <div className="resume-info-value">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
