export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type?: string;
  bullets: string[];
  stack?: string[];
}

export interface ProjectItem {
  number: string;
  title: string;
  problem: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
  isPlaceholder?: boolean;
  statusNote?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year?: string;
}

export const portfolioData = {
  meta: {
    title: "Aviral Awasthi — Backend & Full-Stack Developer",
    description:
      "Backend-leaning full-stack developer building APIs and web apps that hold up in production. Based in Kanpur, India.",
    url: "https://dev-portfolio-seven-bay.vercel.app",
    monogram: "AA",
  },
  nav: [
    { number: "01", label: "About", href: "#about" },
    { number: "02", label: "Experience", href: "#experience" },
    { number: "03", label: "Projects", href: "#projects" },
    { number: "04", label: "Skills", href: "#skills" },
    { number: "05", label: "Education", href: "#education" },
    { number: "06", label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "KANPUR, INDIA · BACKEND & FULL-STACK",
    name: "Aviral Awasthi",
    positioning:
      "Backend-leaning full-stack developer building APIs and web apps that hold up in production.",
    availability: "Available for backend & full-stack roles · Remote or hybrid",
    stampLabel: "OPEN TO WORK · '26",
    primaryCta: {
      label: "View work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Download résumé",
      href: "/resume",
    },
    notebookEndpoints: [
      {
        method: "GET",
        path: "/api/v1/developer/status",
        status: "200 OK",
        latency: "14ms",
        payload: `{
  "name": "Aviral Awasthi",
  "focus": ["Node.js", "Spring Boot", "PostgreSQL"],
  "location": "Kanpur, IN",
  "available": true
}`,
      },
      {
        method: "POST",
        path: "/api/v1/auth/session",
        status: "201 CREATED",
        latency: "28ms",
        payload: `{
  "strategy": "JWT + Refresh Rotation",
  "hashing": "bcrypt",
  "rateLimit": "100 req / 15m",
  "verified": true
}`,
      },
      {
        method: "GET",
        path: "/api/v1/achievements/hackwith-up",
        status: "200 OK",
        latency: "9ms",
        payload: `{
  "event": "Hackwith Uttar Pradesh 2025",
  "standing": "Finalist",
  "pool": "2,500+ teams",
  "shipped": "Under 36 hours"
}`,
      },
    ],
  },
  about: {
    number: "01",
    label: "ABOUT",
    heading: "Engineering with a bias for reliability.",
    image: {
      src: "/images/aviral.jpg",
      alt: "Portrait of Aviral Awasthi",
      caption: "FIG. 01 — KANPUR, IN",
    },
    paragraphs: [
      "I'm a backend-leaning full-stack developer currently pursuing my MCA, with three software engineering internships behind me. Most of my time goes into designing REST APIs, structuring relational and document databases, and wiring up clean React and Next.js interfaces that don't get in the user's way.",
      "Across remote teams at Hausvalley, TechMedBuddy, and YUDI AI, I've learned that production software is mostly about clear contracts, predictable error handling, and code reviews that catch edge cases early. In 2025, my team finished as a Finalist at Hackwith Uttar Pradesh among 2,500+ competing teams—an experience that sharpened how I scope and ship under pressure.",
    ],
    highlights: [
      { label: "Degree", value: "MCA (2028)" },
      { label: "Internships", value: "3 Completed / Active" },
      { label: "Hackwith UP '25", value: "Finalist · 2,500+ teams" },
    ],
  },
  experience: {
    number: "02",
    label: "EXPERIENCE",
    heading: "Where I've shipped code.",
    items: [
      {
        id: "hausvalley",
        role: "Backend Developer Intern",
        company: "Hausvalley Private Limited",
        period: "Aug 2026 – Present",
        location: "Remote",
        bullets: [
          "Completed assigned backend development tasks remotely under the guidance and review of senior engineering mentors.",
        ],
        stack: ["Backend", "APIs"],
      },
      {
        id: "samvedh",
        role: "AI Data Specialist",
        company: "Samvedh Grow Pvt. Ltd.",
        period: "Jul 2026 – Aug 2026",
        location: "Remote (Independent Contractor)",
        type: "Contract",
        bullets: [
          "Completed AI training data tasks (Project Sentinel Ultra) as a freelance contractor, following client guidelines and quality standards.",
          "Completed task submissions, reviews, and qualification assessments; acted on client quality feedback.",
        ],
        stack: ["Data Quality", "Evaluation"],
      },
      {
        id: "techmedbuddy",
        role: "Software Engineer Intern",
        company: "TechMedBuddy",
        period: "Apr 2026 – Sep 2026",
        location: "Remote",
        bullets: [
          "Contributed to backend and frontend development and debugging of real-world applications using JavaScript, React, Node.js, Python, and MongoDB.",
          "Collaborated with the technical team and reported progress to senior leadership.",
        ],
        stack: ["JavaScript", "React", "Node.js", "Python", "MongoDB"],
      },
      {
        id: "yudi-ai",
        role: "Full-Stack Developer Intern",
        company: "YUDI AI",
        period: "Dec 2025 – Apr 2026",
        location: "Remote (Hyderabad, Telangana)",
        bullets: [
          "Built and improved core product features across frontend and backend using React, Node.js, APIs, and databases.",
          "Developed user-facing features in collaboration with product and design teams.",
          "Participated in code reviews, debugging, and testing; followed version control, documentation, and deployment best practices.",
        ],
        stack: ["React", "Node.js", "APIs", "Testing"],
      },
    ] as ExperienceItem[],
  },
  projects: {
    number: "03",
    label: "SELECTED WORK",
    heading: "Things I've built.",
    items: [
      {
        number: "01",
        title: "Real Estate Property Listing Application",
        problem:
          "Property discovery breaks down when search filters, listing state, and user ownership aren't backed by a strict API contract.",
        description:
          "Full-stack property marketplace with JWT authentication, full CRUD listing management, multi-criteria search and filtering, and a responsive UI built to feel fast across devices.",
        tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
        liveUrl: "https://example.com/real-estate-demo",
        codeUrl: "https://github.com/aviralawasthi2005",
      },
      {
        number: "02",
        title: "Diary Notes — Social Media App",
        problem:
          "Sharing personal notes socially requires clean relational modeling for interactions and reliable media handling without slowing down feeds.",
        description:
          "Backend-heavy social journaling platform powered by Spring Boot and PostgreSQL, featuring secure authentication, posts, likes, comments, and Cloudinary image uploads.",
        tags: ["Spring Boot", "PostgreSQL", "Cloudinary", "Java", "REST"],
        liveUrl: "https://example.com/diary-notes-demo",
        codeUrl: "https://github.com/aviralawasthi2005",
      },
      {
        number: "03",
        title: "Next Project — In the Notebook",
        problem:
          "Reserved slot for an upcoming backend/systems build currently being scoped and benchmarked.",
        description:
          "This space is intentionally left open in the notebook for my next production release—focused on distributed APIs, queueing, or developer tooling.",
        tags: ["FastAPI / Docker", "PostgreSQL", "In Progress"],
        isPlaceholder: true,
        statusNote: "SHIPPING SOON",
      },
    ] as ProjectItem[],
  },
  skills: {
    number: "04",
    label: "SKILLS",
    heading: "Tools of the trade.",
    groups: [
      {
        category: "Languages",
        items: ["Java", "JavaScript", "Python", "SQL"],
      },
      {
        category: "Backend",
        items: ["Node.js", "Express.js", "Spring Boot", "FastAPI", "REST", "JWT"],
      },
      {
        category: "Frontend",
        items: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "Bootstrap"],
      },
      {
        category: "Databases",
        items: ["PostgreSQL", "MongoDB"],
      },
      {
        category: "Tools",
        items: [
          "Git",
          "GitHub",
          "Docker",
          "Postman",
          "n8n",
          "Cloudinary",
          "Vercel",
          "Netlify",
          "Render",
        ],
      },
      {
        category: "Core CS",
        items: ["DSA", "OOP", "DBMS", "OS", "CN"],
      },
    ] as SkillGroup[],
  },
  education: {
    number: "05",
    label: "EDUCATION & CREDENTIALS",
    heading: "Foundations & milestones.",
    degrees: [
      {
        degree: "Master of Computer Applications (MCA)",
        institution: "Dr. Virendra Swarup Institute of Computer Studies",
        period: "Expected 2028",
        detail: "Postgraduate focus on software systems, algorithms, and backend architecture.",
      },
      {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Dayanand Academy of Management Studies",
        period: "2023 – 2026",
        detail: "CGPA: 7.83 / 10",
      },
    ] as EducationItem[],
    achievements: [
      {
        title: "Finalist — Hackwith Uttar Pradesh 2025",
        issuer: "Selected among 2,500+ competing teams statewide",
        year: "2025",
      },
    ],
    certifications: [
      {
        title: "40-Day Full-Stack Web Development Training",
        issuer: "SKDeft",
        year: "2025",
      },
      {
        title: "Python & SQL for Data Science",
        issuer: "Scaler",
        year: "2025",
      },
      {
        title: "C++ Programming (40 hours)",
        issuer: "Saylor Academy",
      },
      {
        title: "Problem Solving (Basic)",
        issuer: "HackerRank",
      },
    ] as CertificationItem[],
  },
  contact: {
    number: "06",
    label: "CONTACT",
    heading: "Let's build something.",
    subtext:
      "Have a backend challenge, full-stack role, or product idea? My inbox is open and I reply promptly.",
    email: "aviralawasthi789@gmail.com",
    phone: "+91-8931828037",
    phoneHref: "tel:+918931828037",
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/aviral-awasthi-5529b72a3/",
      },
      {
        label: "GitHub",
        href: "https://github.com/aviralawasthi2005",
      },
      {
        label: "LeetCode",
        href: "https://leetcode.com/u/aviralawasthi2005/",
      },
    ],
  },
};
