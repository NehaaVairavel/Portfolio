// ─── Portfolio Data ─────────────────────────────────────────────────────────

export const personalInfo = {
  greeting: "Hi, I'm",
  name: "Nehaa Vairavel",
  titles: [
    "Full Stack Developer",
    "AI & ML Enthusiast",
    "React Specialist",
    "Problem Solver",
  ],
  description:
    "Building scalable digital products, intelligent systems, and modern web experiences using React, Flask, and Artificial Intelligence.",
  email: "nehaa.vairavel@example.com",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/in/",
  location: "India",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const aboutData = {
  bio: `I'm a passionate Full Stack Developer and AI/ML Enthusiast with a strong foundation in modern web technologies and machine learning. I love turning complex problems into elegant, user-friendly solutions that make a real impact.`,
  bio2: `My journey spans from crafting pixel-perfect React interfaces to training deep learning models. I believe in writing clean, maintainable code and building products that scale.`,
  stats: [
    { number: "2+", label: "Years Experience" },
    { number: "10+", label: "Projects Built" },
    { number: "99.64%", label: "ML Accuracy" },
    { number: "5+", label: "Technologies" },
  ],
};

export const skillsData = [
  {
    category: "Frontend",
    icon: "FiMonitor",
    color: "#7F1D1D",
    skills: ["React JS", "HTML5", "CSS3", "Bootstrap", "JavaScript"],
  },
  {
    category: "Backend",
    icon: "FiServer",
    color: "#991B1B",
    skills: ["Flask", "REST APIs", "Python", "Node.js"],
  },
  {
    category: "Databases",
    icon: "FiDatabase",
    color: "#C2410C",
    skills: ["MongoDB", "MySQL"],
  },
  {
    category: "AI & ML",
    icon: "FiCpu",
    color: "#7F1D1D",
    skills: ["Machine Learning", "Deep Learning", "OpenCV", "MediaPipe", "TensorFlow"],
  },
  {
    category: "Languages",
    icon: "FiCode",
    color: "#991B1B",
    skills: ["Python", "Java", "JavaScript", "SQL"],
  },
  {
    category: "Tools",
    icon: "FiTool",
    color: "#C2410C",
    skills: ["Git", "GitHub", "Postman", "VS Code", "Cloudinary", "Figma"],
  },
];

export const projectsData = [
  {
    id: 1,
    title: "Virtual Mandi",
    subtitle: "Agricultural Marketplace Platform",
    description:
      "A full-stack agricultural marketplace connecting buyers and sellers in real-time. Features dual portals for buyers and sellers, complete authentication system, product management, and seamless marketplace workflow.",
    longDescription:
      "Virtual Mandi is a comprehensive e-commerce platform designed for the agricultural sector, enabling farmers to directly connect with buyers. The platform features separate portals for buyers and sellers with role-based access control.",
    tech: ["React JS", "Flask", "MongoDB", "Cloudinary"],
    features: [
      "Buyer & Seller Portals",
      "JWT Authentication",
      "Product Management",
      "Image Upload via Cloudinary",
      "Real-time Marketplace",
    ],
    gradient: "linear-gradient(135deg, #7F1D1D 0%, #C2410C 100%)",
    category: "Full Stack",
    github: "https://github.com/",
    live: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Sign Language Recognition",
    subtitle: "AI-Powered Tamil Sign Language Detector",
    description:
      "A real-time sign language recognition system achieving 99.64% accuracy in detecting Tamil characters. Uses computer vision and machine learning to bridge communication gaps.",
    longDescription:
      "Built with Python, OpenCV, and MediaPipe, this system uses hand landmark detection to recognize Tamil sign language characters in real-time, then converts them to speech using text-to-speech technology.",
    tech: ["Python", "OpenCV", "MediaPipe", "Machine Learning"],
    features: [
      "Real-Time Recognition",
      "Tamil Character Detection",
      "Text-To-Speech Output",
      "99.64% Accuracy",
      "Hand Landmark Detection",
    ],
    gradient: "linear-gradient(135deg, #991B1B 0%, #7F1D1D 100%)",
    category: "AI & ML",
    github: "https://github.com/",
    live: "#",
    featured: true,
  },
];

export const experienceData = [
  {
    id: 1,
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    period: "2023 – Present",
    type: "Freelance",
    description:
      "Delivering end-to-end web solutions for clients across various domains. Specializing in React frontends paired with Flask backends, integrated with cloud services.",
    achievements: [
      "Delivered 5+ client projects on time and within scope",
      "Built RESTful APIs handling 10k+ requests/month",
      "Integrated third-party APIs and cloud storage solutions",
    ],
  },
];

export const achievementsData = [
  {
    id: 1,
    title: "99.64% Model Accuracy",
    description: "Achieved state-of-the-art accuracy in Tamil Sign Language Recognition using MediaPipe and custom ML pipeline.",
    icon: "FiAward",
    color: "#7F1D1D",
  },
  {
    id: 2,
    title: "Full Stack Project Leadership",
    description: "Led end-to-end development of Virtual Mandi — an agricultural marketplace with dual-portal architecture.",
    icon: "FiUsers",
    color: "#991B1B",
  },
  {
    id: 3,
    title: "Open Source Contributor",
    description: "Actively contributing to open source projects and sharing knowledge with the developer community.",
    icon: "FiGithub",
    color: "#C2410C",
  },
  {
    id: 4,
    title: "Freelance Excellence",
    description: "Consistently delivering high-quality digital products for clients as an independent Full Stack Developer.",
    icon: "FiBriefcase",
    color: "#7F1D1D",
  },
];
