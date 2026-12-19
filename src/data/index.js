export const workExperience = [
  {
    id: 4,
    company: "Great Developers Info Tech Pvt Ltd",
    position: "Software Developer",
    duration: "25 May 2026 - 25 Dec 2026",
    location: "Noida, Uttar Pradesh (Onsite)",
    description:
      "Working on .NET C# framework, HeidiSQL as database, integrating multiple APIs, working on UI enhancement, and many more.",
    skills: [".NET", "C#", "HeidiSQL", "API Integration", "UI/UX"],
  },
  {
    id: 1,
    company: "Devphant Informatica Ltd",
    position: "Full Stack Engineer Intern",
    duration: "16 jan 2026 - 3 May 2026",
    location: "Remote",
    description:
      "Working on multiple websites with a focus on robust backend API design and frontend integration. Implementing scalable solutions using Spring Boot, Next.js, and SQL.",
    skills: ["Spring Boot", "Next.js", "SQL", "Java", "API Design"],
  },
  {
    id: 2,
    company: "Carbon Clock",
    position: "FreeLancer",
    duration: "18 Feb 2026 - 30 may 2026",
    location: "Remote",
    link: "https://www.carbonclock.in/",
    description:
      "Developing the company's official website, focusing on creating a modern, high-performance web presence that scales with the company's growth.",
    skills: ["Next.js", "React", "Tailwind CSS", "Node.js"],
  },
  {
    id: 3,
    company: "Educourse",
    position: "Full Stack Developer Intern",
    duration: "25 May 2025 - 25 Aug 2025",
    location: "Remote",
    description:
      "Worked on 5+ web apps, deployed full-stack solutions on VPS, and built a Hotel Channel Manager syncing 40+ rooms. Improved APIs and SEO for faster performance and better visibility.",
    skills: ["React.js", "Next.js", "Tailwind CSS", "MongoDB", "Node.js"],
  },
];

export const education = [
  {
    id: 1,
    institution: "Madan Mohan Malaviya University of Technology",
    degree: "Bachelor of Technology in Computer Science",
    duration: "November 2022 - May 2026",
    location: "Gorakhpur, Uttar Pradesh, India",
    cgpa: "7.78/10",
  },
  {
    id: 2,
    institution: "Mother Teresa Academy",
    degree: "Class XII - Science Stream",
    duration: "2020 - 2021",
    location: "Darbhanga, Bihar, India",
    percentage: "92.3%",
  },
  {
    id: 3,
    institution: "Madonna English School",
    degree: "Class X (ICSE)",
    duration: "2018 - 2019",
    location: "Darbhanga, Bihar, India",
    percentage: "87.1%",
  },
];

export const projects = [
  {
    title: "Recruit AI – AI Powered ATS",
    description:
      "AI-powered ATS with single/bulk resume parsing, candidate scoring (0–100), skill matching, drag-and-drop hiring pipelines, AI-generated timed assessments with instant grading, and a role-based Candidate Portal with automated stage notifications.",
    image: "/ats.png",
    tech: ["TypeScript", "Python", "liteparse (OCRia-nano-1)", "Neon"],
    github: "https://github.com/sudhanshu657/recruit-CRM",
    demo: "https://recruit-crm-navy.vercel.app/",
  },
  {
    title: "Medico – Healthcare CRM & AI Platform",
    description:
      "3-portal healthcare platform (Patient, Doctor, Admin) with concurrency-safe live slot booking, automated CBC/LFT/KFT/Lipid lab report analysis from PDFs or photos, and encrypted 24/7 AI Doctor voice consultations with emergency detection.",
    image: "/medico.png",
    tech: ["Next.js", "FastAPI", "Python", "JWT", "Neon PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/sudhanshu657/MediAI",
    demo: "https://medi-ai-coral-chi.vercel.app/",
  },
  {
    title: "Carbon Clock website",
    description:
      "A green sustainability platform providing sustainability solutions and offering certificates to users through learning programs.",
    image: "/carbon.png",
    tech: ["Next.js", "MongoDB", "Cloudinary", "Tailwind CSS"],
    github: "https://github.com/carbonclock/Carbon_clock",
    demo: "https://www.carbonclock.in/",
  },
  {
    title: "QuickStay Booking App",
    description:
      "Quickstay is a full-stack hotel booking platform built with the MERN stack, featuring user authentication, hotel/room management, real-time booking, and an admin dashboard.",
    image: "/project_1.png",
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Clerk"],
    github: "https://github.com/sudhanshu657/QuickStay",
    demo: "https://quickstay-black.vercel.app/",
  },
  {
    title: "Pictura",
    description:
      "Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
    image: "/project_2.png",
    tech: ["ClipDrop API", "Tailwind CSS", "MERN", "MongoDB"],
    github: "https://github.com/sudhanshu657/Pictura",
    demo: "https://pictura2-client.onrender.com/",
  },
  {
    title: "SnapCart-E-comm",
    description:
      "Built a full-stack e-commerce platform with persistent carts, real-time updates, and secure checkout to improve user retention. Designed a fast, responsive interface for a smooth shopping experience and implemented reliable user synchronization for accurate account and data management.",
    image: "/project_3.png",
    tech: ["Next js", "Tailwind CSS"],
    github: "https://github.com/sudhanshu657/SnapCart_Ecommerce",
    demo: "https://snap-cart-ecommerce-mu.vercel.app/",
  },
  {
    title: "Gym Website",
    description:
      "A modern gym website designed to inspire and guide users on their fitness journey. With bold visuals, clear call-to-actions, and a responsive design.",
    image: "/project_5.png",
    tech: ["MERN", "Tailwind"],
    github: "https://github.com/sudhanshu657/Gym-website",
    demo: "https://gym-website-wine-eta.vercel.app/",
  },
];

export const skillCategories = [
  {
    category: "Languages",
    items: [
      { name: "Java", src: "/java (2).png" },
      { name: "Python", badge: "Py", color: "bg-yellow-500/15 text-yellow-600 dark:text-yellow-300 border-yellow-500/30" },
      { name: "C#", badge: "C#", color: "bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/30" },
      { name: "JavaScript", src: "/js (2).png" },
      { name: "TypeScript", src: "/typescript.png" },
      { name: "SQL", src: "/database (2).png" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "ASP.NET Core", badge: ".NET", color: "bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30" },
      { name: "Entity Framework", badge: "EF", color: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30" },
      { name: "Spring Boot", badge: "SB", color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30" },
      { name: "Node.js", src: "/nodejs.png" },
      { name: "Express.js", src: "/express (2).png" },
      { name: "REST APIs", src: "/api03.svg" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", src: "/react (2).png" },
      { name: "Next.js", src: "/next03.svg" },
      { name: "Redux Toolkit", badge: "Rdx", color: "bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/30" },
      { name: "Tailwind CSS", src: "/tailwind.svg" },
      { name: "Bootstrap", badge: "B", color: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/30" },
      { name: "HTML5", src: "/html (2).png" },
      { name: "CSS3", src: "/css (1).png" },
    ],
  },
  {
    category: "Database & Cloud",
    items: [
      { name: "SQL Server", badge: "SQL", color: "bg-red-500/15 text-red-600 dark:text-red-300 border-red-500/30" },
      { name: "MySQL", src: "/mysql03.svg" },
      { name: "MongoDB", src: "/mongo03.svg" },
      { name: "Docker", badge: "Dkr", color: "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30" },
      { name: "AWS", badge: "AWS", color: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30" },
    ],
  },
  {
    category: "Tools & AI",
    items: [
      { name: "Git", src: "/git (2).png" },
      { name: "GitHub", src: "/github03.svg" },
      { name: "Postman", src: "/postman (2).png" },
      { name: "LLM Integration", badge: "LLM", color: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-500/30" },
      { name: "RAG", badge: "RAG", color: "bg-teal-500/15 text-teal-600 dark:text-teal-300 border-teal-500/30" },
    ],
  },
];

export const skills = [
  { src: "/java (2).png", alt: "Java" },
  { src: "/js (2).png", alt: "JavaScript" },
  { src: "/typescript.png", alt: "TypeScript" },
  { src: "/react (2).png", alt: "React.js" },
  { src: "/next03.svg", alt: "Next.js" },
  { src: "/nodejs.png", alt: "Node.js" },
  { src: "/express (2).png", alt: "Express.js" },
  { src: "/tailwind.svg", alt: "Tailwind CSS" },
  { src: "/html (2).png", alt: "HTML5" },
  { src: "/css (1).png", alt: "CSS3" },
  { src: "/database (2).png", alt: "SQL" },
  { src: "/mysql03.svg", alt: "MySQL" },
  { src: "/mongo03.svg", alt: "MongoDB" },
  { src: "/api03.svg", alt: "REST APIs" },
  { src: "/git (2).png", alt: "Git" },
  { src: "/github03.svg", alt: "GitHub" },
  { src: "/postman (2).png", alt: "Postman" },
];

export const socialLinks = [
  { icon: "Github", href: "https://github.com/sudhanshu657", label: "GitHub", color: "hover:text-purple-400" },
  { icon: "Linkedin", href: "https://www.linkedin.com/in/sudhanshu-singh-a96489258/", label: "LinkedIn", color: "hover:text-blue-400" },
];

export const heroData = {
  title: "Fullstack & Software Developer",
  subtitle: "I am constantly learning and adapting to new technologies to grow as a software engineer.",
  tagline: "Code. Create. Scale.",
  cvPath: "/myresume (13).pdf",
};
