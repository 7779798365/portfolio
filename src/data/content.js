// All site copy lives here. Edit this file to update content without touching components.

export const brand = {
  name: 'Dev Stack',
  tagline: 'Building scalable backend systems and AI-driven solutions for the real world.',
  shortTagline: 'Backend • AI • Web',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'focus', label: 'Focus' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  headline: 'We build scalable backend systems & AI-driven products.',
  subhead:
    "Dev Stack — Muhammad Moosa & Muhammad Shayan. Specialized in Node.js, REST APIs, modern web apps, and applied AI.",
  primaryCta: { label: 'View Projects', target: 'projects' },
  secondaryCta: { label: 'Contact', target: 'contact' },
}

export const team = [
  {
    name: 'Muhammad Moosa',
    role: 'Backend & AI',
    initials: 'MM',
    gradient: 'from-accent-1 to-accent-2',
  },
  {
    name: 'Muhammad Shayan',
    role: 'Web & AI',
    initials: 'MS',
    gradient: 'from-accent-2 to-accent-1',
  },
]

export const about = {
  heading: 'Who we are',
  body: "We're motivated, detail-oriented web developers and AI enthusiasts with strong expertise in Node.js, Express, and MongoDB. Currently enrolled in the Certified Agentic AI & Robotics Engineering program at PIAIC, we're focused on building scalable backend systems, secure APIs, and real-world applications that ship.",
  highlights: [
    { icon: 'map-pin', label: 'Based in Karachi, Pakistan' },
    { icon: 'server', label: 'Backend-first mindset' },
    { icon: 'brain-circuit', label: 'AI & robotics focused' },
    { icon: 'lightbulb', label: 'Strong problem solvers' },
  ],
}

export const skills = [
  {
    category: 'Backend',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication'],
  },
  {
    category: 'Frontend',
    icon: 'layout',
    items: ['HTML', 'CSS', 'JavaScript (ES6+)', 'React.js (Beginner)'],
  },
  {
    category: 'Databases',
    icon: 'database',
    items: ['MongoDB', 'MySQL (Basic)', 'Firebase (Basic)'],
  },
  {
    category: 'AI & Emerging Tech',
    icon: 'sparkles',
    items: ['Agentic AI', 'Prompt Engineering', 'Robotics Fundamentals'],
  },
  {
    category: 'Tools & Platforms',
    icon: 'wrench',
    items: ['Git & GitHub', 'VS Code', 'Postman', 'Figma', 'Vercel & Netlify'],
  },
]

export const projects = [
  {
    title: 'QuickCart',
    subtitle: 'E-Commerce Web Application',
    description:
      'A modern e-commerce web application focused on delivering a smooth and responsive shopping experience with clean UI and structured frontend architecture.',
    features: [
      'Product listing & browsing',
      'Cart functionality',
      'Responsive, mobile-first design',
      'Clean, production-ready UI',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://quick-cart-ten-lake.vercel.app/',
    githubUrl: 'https://github.com/7779798365/QuickCart.git',
    screenshot: true,
  },
  {
    title: 'Task Management System',
    subtitle: 'Backend-Focused API',
    description:
      'A secure task management system emphasizing backend architecture, API design, and scalability. Built around clean REST principles and full CRUD coverage.',
    features: [
      'Authentication & authorization',
      'Full CRUD operations',
      'REST API architecture',
      'Clean HTML/CSS UI',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'HTML/CSS'],
    liveUrl: '#',
    githubUrl: '#',
    screenshot: false,
    comingSoon: true,
  },
]

export const education = [
  {
    date: '2025 – Present',
    title: 'Certified Agentic AI & Robotics Engineering',
    org: 'PIAIC',
    status: 'Ongoing',
  },
  {
    date: '2024 – Present',
    title: 'Generative AI & Cloud Computing',
    org: 'GIAIC',
    status: 'Ongoing',
  },
  {
    date: '2024 – Present',
    title: 'Web & Mobile App Development',
    org: 'Saylani Mass IT Training (SMIT)',
    status: 'Ongoing',
  },
]

export const focus = [
  {
    icon: 'server-cog',
    title: 'Backend-first development',
    description: 'Scalable APIs, secure auth, clean architecture.',
  },
  {
    icon: 'bot',
    title: 'AI & robotics learning',
    description: 'Agentic systems, prompt engineering, applied research.',
  },
  {
    icon: 'trophy',
    title: 'Hackathons & tech events',
    description: 'Competing, shipping fast, learning from real constraints.',
  },
  {
    icon: 'trending-up',
    title: 'Continuous learning',
    description: 'Always building. Always leveling up.',
  },
]

export const contact = {
  heading: "Let's talk",
  sub: "Have a project, an opportunity, or just want to say hi? Drop us a line.",
  emails: [
    { address: 'marketing.moosa10@gmail.com', owner: 'Moosa' },
    { address: 'shayankareem000@gmail.com', owner: 'Shayan' },
  ],
  phones: [
    { number: '0333-2172037', owner: 'Moosa' },
    { number: '0310-2045986', owner: 'Shayan' },
  ],
  location: 'Karachi, Pakistan',
  // Replace these with real profiles when ready
  socials: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
  },
  closingLine: "Let's build something impactful together.",
}

export const seo = {
  title: 'Dev Stack — Backend Engineers & AI Enthusiasts',
  description:
    "Dev Stack is Muhammad Moosa & Muhammad Shayan — a duo of backend-leaning web developers and AI enthusiasts based in Karachi, building scalable systems and real-world AI products.",
  url: 'https://devstack.dev',
  // Replace og-image.png in /public with your own
  image: '/og-image.png',
}
