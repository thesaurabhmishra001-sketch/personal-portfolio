export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'coding', label: 'Coding' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
];

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/thesaurabhmishra001-sketch', icon: 'github' },
  { name: 'LinkedIn', url: 'https://in.linkedin.com/in/saurabh-mishra-60914a308', icon: 'linkedin' },
  { name: 'Email', url: '#contact', icon: 'mail' }
];

export const techBadges = ['Java', 'React', 'JavaScript', 'MongoDB', 'MySQL', 'DSA'];

export const brandingCards = [
  { title: 'Full Stack Development', description: 'Elegant frontend ecosystems paired with robust backend services.' },
  { title: 'Backend Engineering', description: 'APIs and infrastructure designed for scale, security, and speed.' },
  { title: 'API Architecture', description: 'Clean, versioned API layers built for extensibility and reliability.' },
  { title: 'UI Engineering', description: 'Pixel-perfect interfaces with thoughtful motion and accessibility.' },
  { title: 'Performance Optimization', description: 'Fast bundles, efficient rendering, and crisp runtime performance.' },
  { title: 'Problem Solving', description: 'Turning complex requirements into practical, maintainable systems.' }
];

export const skills = [
  {
    category: 'Languages',
    items: [
      { name: 'Java', evidence: 'Used during Java Technology internship and academic backend projects' },
      { name: 'JavaScript', evidence: 'Used for interactive portfolio and full-stack web application interfaces' },
      { name: 'SQL', evidence: 'Applied in database coursework and Java/MySQL project workflows' },
      { name: 'Python', evidence: 'Practiced for programming fundamentals and problem solving' },
      { name: 'C', evidence: 'Built fundamentals through diploma and core programming coursework' }
    ]
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React', evidence: 'Used to build this portfolio and modern dashboard-style interfaces' },
      { name: 'HTML', evidence: 'Structured responsive pages, forms, and semantic UI sections' },
      { name: 'CSS', evidence: 'Styled dark dashboards, layouts, spacing systems, and responsive views' },
      { name: 'Tailwind CSS', evidence: 'Used for fast, consistent component styling in the portfolio' }
    ]
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', evidence: 'Used in full-stack project architecture and API workflows' },
      { name: 'Express.js', evidence: 'Built REST-style backend routes for project data handling' },
      { name: 'Java Backend', evidence: 'Practiced backend logic through internship and mini-project work' },
      { name: 'API Integration', evidence: 'Connected frontend forms and dashboards with backend data flows' }
    ]
  },
  {
    category: 'Database',
    items: [
      { name: 'MongoDB', evidence: 'Used for ExpFin Track data storage and MongoDB Cloud workflows' },
      { name: 'MySQL', evidence: 'Used in Library Management System and database coursework' },
      { name: 'DBMS', evidence: 'Studied schemas, queries, relationships, and practical data modeling' }
    ]
  },
  {
    category: 'Tools',
    items: [
      { name: 'GitHub', evidence: 'Maintains project repositories and version-controlled code' },
      { name: 'VS Code', evidence: 'Primary development environment for frontend and backend work' },
      { name: 'Vercel', evidence: 'Used for deploying and previewing frontend projects' },
      { name: 'Netlify', evidence: 'Familiar with simple static site deployments' }
    ]
  },
  {
    category: 'Problem Solving',
    items: [
      { name: 'DSA Fundamentals', evidence: 'Solved 500+ algorithmic questions across coding platforms' },
      { name: 'Debugging', evidence: 'Improves projects through issue tracing, testing, and iteration' },
      { name: 'Algorithm Design', evidence: 'Practices arrays, strings, logic, and core interview patterns' }
    ]
  }
];

export const projects = [
  {
    id: 'portfolio-site',
    title: 'Personal Portfolio Website',
    subtitle: 'Developer showcase',
    summary: 'A modern portfolio website that highlights skills, projects, and contact details with polished dark mode styling.',
    features: ['Responsive design', 'Smooth animations', 'Project showcase', 'Contact form'],
    highlights: ['Built with React and Tailwind CSS', 'Focused on readability and recruiter-friendly layout', 'Optimized for mobile and desktop'],
    stack: ['React', 'Tailwind CSS', 'JavaScript', 'Vercel'],
    image: '/projects/portfolio-home.png',
    demo: '/',
    code: '#'
  },
  {
    id: 'online-quiz-system',
    title: 'Online Quiz System',
    subtitle: 'Interactive learning app',
    summary: 'A quiz platform with timed questions, score tracking, and user-friendly review screens for students and learners.',
    features: ['Question banks', 'Score dashboard', 'Timer support', 'Responsive UI'],
    highlights: ['Implemented dynamic quiz flows and score calculation', 'Designed clean UI for mobile-first usage', 'Used Node.js backend for question storage'],
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'CSS'],
    image: '',
    demo: '#',
    code: '#'
  },
  {
    id: 'expfin-track',
    title: 'ExpFin Track',
    subtitle: 'Personal finance dashboard',
    summary: 'A full-stack finance tracker for managing income, expenses, accounts, budgets, reports, and activity history through a clean dashboard experience.',
    features: ['Income and expense workflows', 'Budget alerts and summaries', 'Account management', 'Admin panel and activity logs'],
    highlights: [
      'Built a dashboard with balance, income, expense, trend, and budget-alert views',
      'Added structured forms for recurring income, transaction dates, currencies, accounts, and notes',
      'Designed admin-facing views for users, expenses, income, budgets, accounts, and user details'
    ],
    stack: ['React', 'JavaScript', 'MongoDB', 'Node.js', 'Express', 'CSS'],
    image: '/projects/expfin-dashboard.png',
    demo: '#',
    code: 'https://github.com/thesaurabhmishra001-sketch/expfintrack'
  }
];

export const codingProfiles = [
  { label: 'DSA practice', value: '500+ problems', detail: 'Focused on arrays, strings, and logic', url: '' },
  { label: 'Codeforces', value: 'Sanyasii', detail: 'Active competitive programming profile', url: 'https://codeforces.com/profile/Sanyasii' },
  { label: 'GeeksforGeeks', value: 'Learning hub', detail: 'Concept refresh and interview prep', url: '' }
];

export const terminalLines = [
  { command: 'whoami', result: 'Saurabh Mishra' },
  { command: 'role', result: 'Full Stack Developer' },
  { command: 'skills', result: 'React • Node.js • Express • MongoDB • TypeScript • Tailwind' },
  { command: 'currently_building', result: 'Portfolio refresh & client apps' },
  { command: 'interests', result: 'Web apps • APIs • UI design • learning' }
];

export const metrics = [
  { label: 'Projects Completed', value: 7 },
  { label: 'GitHub Contributions', value: 92 },
  { label: 'Web Apps Deployed', value: 3 },
  { label: 'Learning Hours', value: 850 },
  { label: 'Team Collaborations', value: 4 }
];

export const currentlyBuilding = [
  'Portfolio refresh',
  'Task collaboration tool',
  'Personal finance dashboard'
];

export const testimonials = [
  {
    name: 'Amit Sharma',
    title: 'Product Lead, Nova Ventures',
    quote: 'Saurabh consistently delivered clean, scalable, and high-quality frontend and backend solutions. His attention to detail and UI implementation skills were outstanding.',
    avatar: 'AS'
  },
  {
    name: 'Priya Singh',
    title: 'Head of Growth, BrightStack',
    quote: 'Excellent problem-solving skills and modern development practices. Delivered high-performance solutions with exceptional responsiveness.',
    avatar: 'PS'
  },
  {
    name: 'Rahul Verma',
    title: 'Founder, Flux Labs',
    quote: 'Professional, fast learner, and highly reliable developer with strong engineering fundamentals.',
    avatar: 'RV'
  }
];

export const timeline = [
  {
    role: 'Java Technology Intern',
    company: 'Mecatredz Technology',
    duration: 'July 2022 - September 2022',
    type: 'Internship',
    summary: 'Completed a structured Java internship focused on Core Java, Advanced Java concepts, database connectivity, and small application workflows.',
    achievements: [
      'Practiced Core Java and Advanced Java concepts through guided assignments and implementation tasks',
      'Built mini-project workflows including a Library Management System using Java and MySQL',
      'Worked with NetBeans, IntelliJ IDEA, SQL, and backend integration fundamentals'
    ],
    tech: ['Java', 'NetBeans', 'IntelliJ IDEA', 'SQL']
  }
];

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Dr. K.N. Modi Institute of Engineering and Technology, Modinagar',
  date: '2023 - Present',
  cgpa: '7.2 / 10',
  summary: 'Building a strong foundation in programming, data structures, algorithms, database management systems, operating systems, and object-oriented programming.',
  history: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      school: 'Dr. K.N. Modi Institute of Engineering and Technology, Modinagar',
      date: '2023 - Present',
      result: 'CGPA: 7.2 / 10'
    },
    {
      degree: 'Diploma in Computer Science and Engineering',
      school: 'Government Polytechnic, Aadampur, Tarabganj, Gonda',
      date: '2020 - 2023',
      result: 'Percentage: 72.56%'
    },
    {
      degree: 'High School',
      school: 'A Saraswati V M Sr Sec School, Saket, Faizabad, UP',
      date: '2019 - 2020',
      result: 'Percentage: 77.60%'
    }
  ]
};

export const certifications: string[] = [];
