import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { navLinks, personalInfo } from '../../data/portfolioData';
import './Footer.css';

const scrollTo = (href) => {
  const id = href.replace('#', '');
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-mark">N</div>
              <span className="footer-logo-text">Nehaa<span>.dev</span></span>
            </div>
            <p className="footer-brand-desc">
              Full Stack Developer &amp; AI/ML Enthusiast building scalable digital products and
              intelligent systems. Based in India, open to remote opportunities worldwide.
            </p>
            <div className="footer-social-links">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="GitHub" id="footer-social-github">
                <FiGithub />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="LinkedIn" id="footer-social-linkedin">
                <FiLinkedin />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="footer-social-btn" aria-label="Email" id="footer-social-email">
                <FiMail />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="footer-col-title">Navigation</p>
            <div className="footer-col-links">
              {navLinks.slice(0, 4).map((l) => (
                <button key={l.href} className="footer-col-link" onClick={() => scrollTo(l.href)}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* More links */}
          <div>
            <p className="footer-col-title">More</p>
            <div className="footer-col-links">
              {navLinks.slice(4).map((l) => (
                <button key={l.href} className="footer-col-link" onClick={() => scrollTo(l.href)}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <p className="footer-col-title">Built With</p>
            <div className="footer-col-links">
              {['React JS', 'Framer Motion', 'CSS3', 'Vite', 'Vercel'].map((t) => (
                <span key={t} className="footer-col-link" style={{ cursor: 'default' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {year} <span>Nehaa Vairavel</span>. All rights reserved.
          </p>

          <div className="footer-made-with">
            Made with <span className="heart">♥</span> in India
          </div>

          <div className="footer-tech-tags">
            {['React', 'Framer Motion', 'CSS3'].map((t) => (
              <span className="footer-tech-tag" key={t}>{t}</span>
            ))}
          </div>

          <motion.button
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
            id="footer-back-to-top"
          >
            <FiArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
