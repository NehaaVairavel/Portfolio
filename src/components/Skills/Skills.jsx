import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FiMonitor, FiServer, FiDatabase, FiCpu, FiCode, FiTool,
} from 'react-icons/fi';
import { skillsData } from '../../data/portfolioData';
import './Skills.css';

const iconMap = {
  FiMonitor: <FiMonitor />,
  FiServer: <FiServer />,
  FiDatabase: <FiDatabase />,
  FiCpu: <FiCpu />,
  FiCode: <FiCode />,
  FiTool: <FiTool />,
};

const allTech = [
  'React JS', 'Flask', 'Python', 'JavaScript', 'MongoDB', 'MySQL',
  'OpenCV', 'MediaPipe', 'TensorFlow', 'Java', 'Git', 'Postman',
  'REST APIs', 'Machine Learning', 'Deep Learning', 'Cloudinary', 'VS Code',
  'HTML5', 'CSS3', 'Bootstrap',
];

const marqueeItems = [...allTech, ...allTech];

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="badge badge-primary">Technical Skills</span>
          <h2 className="section-title">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="section-subtitle">
            A curated set of technologies I use to craft fast, scalable, and intelligent applications.
          </p>
          <div className="section-divider" />
        </motion.div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {skillsData.map((cat, i) => (
            <motion.div
              key={cat.category}
              className="skill-category-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              id={`skill-card-${cat.category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="skill-card-header">
                <div className="skill-card-icon">{iconMap[cat.icon]}</div>
                <div>
                  <div className="skill-card-title">{cat.category}</div>
                  <div className="skill-card-count">{cat.skills.length} technologies</div>
                </div>
              </div>
              <div className="skill-tags">
                {cat.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Marquee */}
        <motion.div
          className="skills-marquee-wrap"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <p className="skills-marquee-label">Technologies I work with</p>
          <div className="skills-marquee" role="marquee" aria-label="Tech stack">
            {marqueeItems.map((tech, i) => (
              <span className="marquee-tech-chip" key={`${tech}-${i}`}>
                <span className="marquee-dot" />
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
