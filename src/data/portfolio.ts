export type ProjectCategory = "Full Stack" | "AI" | "Backend" | "Frontend";

export type Project = {
  title: string;
  slug: string;
  description: string;
  categories: ProjectCategory[];
  stack: string[];
  features: string[];
  github: string;
  demo?: string;
  gradient: string;
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "TypeScript",
  "REST APIs",
  "Firebase",
  "OpenAI API",
  "Gemini API"
];

export const skills = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Authentication", "API Integration"]
  },
  {
    category: "Database",
    items: ["MongoDB", "Firebase", "Data Modeling", "Cloud Storage"]
  },
  {
    category: "Tools",
    items: ["GitHub", "Postman", "Vercel", "OpenAI API", "Gemini API"]
  }
];

export const projects: Project[] = [
  {
    title: "Smart Finance Tracker",
    slug: "smart-finance-tracker",
    description:
      "A full-stack MERN finance dashboard for expense tracking, AI-powered spending insights, and document-based transaction imports.",
    categories: ["Full Stack", "AI", "Frontend"],
    stack: ["React", "Node.js", "Express", "MongoDB", "OpenAI API"],
    features: [
      "Expense tracking and interactive dashboard analytics",
      "AI-generated spending insights via OpenAI API",
      "CSV and PDF upload workflows for transaction imports"
    ],
    github: "https://github.com/SaimaSaleem12/Smart-Finance-Tracker",
    demo: "",
    gradient: "from-violet-500/30 via-purple-400/20 to-indigo-700/30"
  },
  {
    title: "AI Email Outreach System",
    slug: "ai-email-outreach-system",
    description:
      "An automated AI-powered lead outreach platform that generates personalised emails, filters prospects, and manages campaign workflows.",
    categories: ["AI", "Backend", "Full Stack"],
    stack: ["React", "Node.js", "Express.js", "Gemini API", "MongoDB"],
    features: [
      "AI-generated personalised outreach emails via Gemini API",
      "Lead filtering, scoring, and prospect management",
      "Automated end-to-end email campaign workflows"
    ],
    github: "https://github.com/SaimaSaleem12/AI-Email-Outreach-System",
    demo: "",
    gradient: "from-fuchsia-500/30 via-pink-400/20 to-rose-700/30"
  },
  {
    title: "Weather API Dashboard",
    slug: "weather-api-dashboard",
    description:
      "A real-time weather application with dynamic backgrounds, forecast charts, and an AI chatbot powered by Google Gemini for weather queries.",
    categories: ["Frontend", "AI"],
    stack: ["HTML5", "Tailwind CSS", "JavaScript", "Chart.js", "Gemini API", "OpenWeatherMap API"],
    features: [
      "Real-time weather with dynamic condition-based backgrounds",
      "5-day forecast charts and filterable weather tables",
      "AI chatbot (Gemini) for interactive weather queries"
    ],
    github: "https://github.com/SaimaSaleem12/WeatherAPI",
    demo: "",
    gradient: "from-sky-500/30 via-cyan-400/20 to-teal-700/30"
  },
  {
    title: "Path Finders Client Website",
    slug: "path-finders-client-website",
    description:
      "A multi-page client website for an overseas education consultancy, covering study destinations, services, and contact workflows.",
    categories: ["Frontend"],
    stack: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    features: [
      "Multi-page site covering study destinations (UK, US, Canada, Australia, Finland)",
      "Services and contact pages with clean, responsive layout",
      "Custom navigation and brand-aligned UI design"
    ],
    github: "https://github.com/SaimaSaleem12/Path-Finders-Client-Website",
    demo: "",
    gradient: "from-emerald-500/25 via-teal-400/20 to-cyan-700/25"
  },
  {
    title: "Café Management System",
    slug: "cafe-management-system",
    description:
      "A desktop application for full café operations management — orders, inventory, staff scheduling, reservations, and sales reports.",
    categories: ["Backend", "Full Stack"],
    stack: ["C#", "WinForms", ".NET Framework", "MSSQL"],
    features: [
      "Order placement with menu categories (appetizers, mains, desserts)",
      "Inventory, staff, and reservation management modules",
      "Sales reporting and cashier interface with role-based access"
    ],
    github: "https://github.com/SaimaSaleem12/Cafe-Management-System",
    demo: "",
    gradient: "from-amber-500/25 via-orange-400/20 to-rose-600/25"
  },
  {
    title: "Legal Services Platform",
    slug: "legal-services-platform",
    description:
      "A legal collaboration product that connects lawyers, mentors, and learners through resources and guided networking.",
    categories: ["Full Stack", "Frontend"],
    stack: ["React", "Express.js", "MongoDB", "Tailwind CSS"],
    features: [
      "Lawyer networking experience",
      "Mentor system for legal guidance",
      "Shared legal resources and profiles"
    ],
    github: "https://github.com/SaimaSaleem12",
    demo: "",
    gradient: "from-slate-500/25 via-slate-400/20 to-slate-700/25"
  }
];

export const experience = [
  {
    role: "STEM Trainer",
    company: "Junior Coderz",
    type: "Part-time",
    period: "Apr 2026 - Present",
    location: "United Arab Emirates · Remote",
    skills: ["STEM Education", "Programming Fundamentals", "Mentoring"],
    points: [
      "Deliver STEM and coding training sessions for learners in a remote teaching environment.",
      "Guide students through programming concepts, logical thinking, and task-based practice.",
      "Support learning outcomes through clear explanations, examples, and hands-on activities."
    ]
  },
  {
    role: "Lab Demonstrator",
    company: "National University of Computer and Emerging Sciences",
    type: "Contract",
    period: "Aug 2025 - Feb 2026",
    location: "Islamabad, Pakistan · On-site",
    skills: ["Problem Solving", "Teaching", "Technical Support"],
    points: [
      "Assisted lab sessions for 40+ students and supported task completion.",
      "Graded assignments and helped clarify technical concepts during practical sessions.",
      "Supported students with problem solving, debugging, and course-related exercises."
    ]
  },
  {
    role: "WordPress Intern",
    company: "PlusLogix",
    type: "Internship",
    period: "Aug 2023 - Jan 2024",
    location: "Remote",
    skills: ["Elementor", "WooCommerce", "WordPress", "Responsive Design"],
    points: [
      "Enhanced UI and overall functionality of existing WordPress websites for brands including PlusLogix and Rank Inventors.",
      "Redesigned core sections such as homepages and services pages with a focus on layout consistency and user flow.",
      "Developed a complete WordPress website for a fast food brand with a clean interface aligned with brand identity.",
      "Designed custom headers and footers while refining site-wide UI elements for uniform navigation."
    ]
  },
  {
    role: "Web Development Intern",
    company: "DataInsight",
    type: "Internship",
    period: "Jun 2023 - Aug 2023",
    location: "FAST NUCES Islamabad · On-site",
    skills: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
    points: [
      "Developed a responsive MERN web application for digitizing medical prescriptions and improving access to medical records.",
      "Integrated Tailwind CSS to create a clean, user-friendly interface optimized across devices.",
      "Focused on performance optimization to ensure fast load times and smooth functionality.",
      "Collaborated with the development team to troubleshoot technical issues and improve app stability."
    ]
  }
];

export const honors = [
  {
    title: "Dean's List of Honour",
    issuer: "Rector, FAST NUCES",
    period: "Fall 2025",
    description: "Awarded for outstanding academic performance in the Fall 2025 semester at FAST NUCES."
  },
  {
    title: "Dean's List of Honour",
    issuer: "Rector, FAST NUCES",
    period: "Spring 2024",
    description: "Awarded for outstanding academic performance in the Spring 2024 semester at FAST NUCES."
  }
];

export const certifications = [
  {
    title: "Frontend Web Development with React.JS & JavaScript",
    issuer: "Google Developer Student Clubs",
    date: "Jul 2023",
    credential: ""
  },
  {
    title: "Learn Git, GitHub & Version Control",
    issuer: "DevTown",
    date: "Jun 2023",
    credential: ""
  }
];
