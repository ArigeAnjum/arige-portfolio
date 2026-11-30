/**
 * All portfolio content lives here. Edit this file to update the website
 * and the /resume page. No component changes needed.
 */

export const profile = {
  name: "Engr. Arige Anjum",
  shortName: "Arige Anjum",
  initials: "AA",
  headline: "Software Engineer & MERN Stack Developer",
  roles: ["MERN Stack Developer", "React & Next.js Developer", "Lab Instructor", "MS (AI) Candidate"],
  location: "Islamabad, Pakistan",
  email: "arigeanjum@gmail.com",
  phone: "+92 341 5983887",
  /** Set to false to hide the phone number and WhatsApp button on the public site. */
  showPhone: true,
  linkedin: "https://www.linkedin.com/in/engr-arige-anjum-a3197725b",
  /** Add your GitHub profile URL to show GitHub links, e.g. "https://github.com/username" */
  github: "",
  /** Put a square photo in /public (e.g. "/photo.jpg") and set the path here. */
  photo: "",
  /** Shows the "Open to opportunities" badge. Set to false to hide it. */
  openToWork: true,
  resumeFile: "/Arige_Anjum_Resume.pdf",
  summary:
    "I'm a software engineer and MERN stack developer with 2.5+ years of experience. My professional development work includes building responsive, production-grade web interfaces with React.js, Next.js, TypeScript and Tailwind CSS. I'm currently a Lab Instructor at FAST-NUCES Islamabad and an MS (Artificial Intelligence) student researching computer vision and tiny object detection.",
};

/** Used for SEO and social sharing. Set NEXT_PUBLIC_SITE_URL to your real domain when deploying. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "2.5+", label: "Years of professional experience" },
  { value: "6", label: "Featured web application projects" },
  { value: "45", label: "Studies covered in my literature review" },
  { value: "3.5", label: "CGPA, BS Software Engineering" },
];

export const strengths = [
  {
    icon: "layers",
    title: "Reusable component systems",
    text: "I turn UI designs into reusable, accessible components that stay consistent across desktop and mobile.",
  },
  {
    icon: "database",
    title: "State & API integration",
    text: "REST API integration and predictable state with Redux and RTK Query.",
  },
  {
    icon: "brain",
    title: "AI & computer vision",
    text: "MS (AI) research on tiny object detection for lightweight UAV detectors.",
  },
  {
    icon: "users",
    title: "Teaching & teamwork",
    text: "I mentor undergraduates in labs, including MERN, Docker and Kubernetes, and have worked in cross-functional teams using Git and Jira.",
  },
] as const;

export const experience = [
  {
    role: "Lab Instructor",
    company: "FAST-NUCES, Islamabad Campus",
    period: "Aug 2025 – Present",
    current: true,
    points: [
      "Conduct and supervise computer science and software engineering labs for undergraduate students.",
      "Most recently taught the Software Construction and Development lab, covering MERN stack development, Docker and Kubernetes.",
      "Guide students through practical programming assignments, debugging and project work.",
      "Contribute to outcome-based education (OBE) activities; completed the department's OBE Training Workshop.",
    ],
    tags: ["MERN Stack", "Docker", "Kubernetes", "Teaching", "Mentoring", "OBE"],
  },
  {
    role: "Frontend Web Developer",
    company: "Code Experts Ltd., Rawalpindi",
    period: "Apr 2023 – Aug 2025",
    current: false,
    points: [
      "Built and maintained responsive web applications using React.js, Next.js, TypeScript, Redux and Tailwind CSS.",
      "Turned UI designs into reusable, accessible components across desktop and mobile.",
      "Integrated RESTful APIs and managed application state with Redux.",
      "Collaborated with cross-functional teams on feature delivery using Git and Jira.",
    ],
    tags: ["React.js", "Next.js", "TypeScript", "Redux", "Tailwind CSS"],
  },
  {
    role: "Frontend Development Intern",
    company: "CodeAlpha",
    period: "1 month",
    current: false,
    points: [
      "Completed the frontend internship and received an offer letter to continue.",
      "Built a responsive portfolio website and an arithmetic calculator.",
    ],
    tags: ["HTML", "CSS", "Tailwind CSS", "JavaScript"],
  },
  {
    role: "Web Development & Graphic Design Intern",
    company: "Moboroid, Mirpur, Azad Kashmir",
    period: "Aug 2021 – Nov 2021",
    current: false,
    points: ["Worked on web development and graphic design tasks."],
    tags: ["HTML", "Bootstrap", "WordPress", "Graphic Design"],
  },
];

export type ProjectCategory = "Dashboards" | "Learning" | "Finance & Mining";

export type Project = {
  title: string;
  subtitle: string;
  category: ProjectCategory;
  visual: "bookings" | "reviews" | "mining" | "courses" | "finance" | "languages";
  description: string;
  features: string[];
  stack: string[];
  /** Optional: add links when you can share them publicly. Buttons appear automatically. */
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    title: "BSM — BackStage Member",
    subtitle: "Hotel management dashboard",
    category: "Dashboards",
    visual: "bookings",
    description:
      "Admin and super-admin dashboard for a hotel management application, with a responsive UI for profiles, bookings and hotel data.",
    features: ["Admin & super-admin views", "Booking management", "Profile management"],
    stack: ["Next.js", "Tailwind CSS", "Redux"],
  },
  {
    title: "Ejbni",
    subtitle: "Food reviews admin dashboard",
    category: "Dashboards",
    visual: "reviews",
    description:
      "Admin panel for a food review platform: curate restaurants, moderate reviews and follow analytics for users, submissions and restaurants.",
    features: ["Review moderation", "Analytics & stats", "Ads, subcategories & delivery options"],
    stack: ["Next.js", "Tailwind CSS", "RTK Query"],
  },
  {
    title: "Learna",
    subtitle: "Multilingual learning platform",
    category: "Learning",
    visual: "languages",
    description:
      "A multilingual learning management system with separate learner and instructor dashboards, built for accessibility across languages.",
    features: ["Multi-language support", "Learner & instructor dashboards", "Course management"],
    stack: ["Next.js", "Tailwind CSS", "shadcn/ui", "RTK Query"],
  },
  {
    title: "Nestabl",
    subtitle: "Financial platform",
    category: "Finance & Mining",
    visual: "finance",
    description:
      "A financial platform presenting clear analytics and performance metrics, with an interface for managing diverse assets.",
    features: ["Financial analytics", "Performance metrics", "Asset management UI"],
    stack: ["Next.js", "Tailwind CSS", "RTK Query"],
  },
  {
    title: "LMS",
    subtitle: "Learning management system",
    category: "Learning",
    visual: "courses",
    description:
      "A learning management system covering course creation, user profiles and content management in a responsive interface.",
    features: ["Course creation", "User profiles", "Content management"],
    stack: ["Next.js", "Tailwind CSS", "Material UI", "RTK Query"],
  },
  {
    title: "Onmine",
    subtitle: "Mining application UI",
    category: "Finance & Mining",
    visual: "mining",
    description:
      "A miner application interface with a user profile and a dashboard for monitoring and tracking mining performance.",
    features: ["Mining activity dashboard", "Performance tracking", "User profile"],
    stack: ["Next.js", "Tailwind CSS"],
  },
];

export const research = {
  title: "Degradation-Aware Training for Tiny Object Detection in Lightweight UAV Detectors",
  status: "Submitted",
  venue: "Symposium on Advanced AI Research, FAST-NUCES Islamabad (1 Dec 2026)",
  supervisor: "Muhammad Atif Saeed",
  findings: [
    { value: "21", label: "Degradation conditions studied (blur, noise, low light) using YOLOv8n on VisDrone" },
    { value: "+2.8", label: "Point robustness gain on seen degradations from training on degraded images" },
    { value: "≈ +1", label: "Point tiny-object recall gain from paired clean and degraded views, at no inference cost" },
  ],
  model: "YOLOv8n · 3.14M parameters · VisDrone",
  review:
    "Literature review: reviewed 45 studies on real-time tiny-object detection in drone imagery and drafted seven reporting recommendations.",
};

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "UI & Styling",
    skills: ["Tailwind CSS", "shadcn/ui", "Material UI", "Bootstrap", "Responsive Design"],
  },
  {
    title: "Backend & Database",
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "DevOps",
    skills: ["Docker", "Kubernetes"],
  },
  {
    title: "State & Data",
    skills: ["Redux", "RTK Query", "REST APIs"],
  },
  {
    title: "AI & Research",
    skills: ["Computer Vision", "Object Detection (YOLOv8)", "UAV Imagery", "Machine Learning"],
  },
  {
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "Vercel", "Jira"],
  },
  {
    title: "Also",
    skills: ["C++", "C#", "WordPress", "Graphic Design"],
  },
];

export const softSkills = ["Communication", "Problem Solving", "Teamwork", "Time Management"];

export const education = [
  {
    degree: "MS, Artificial Intelligence",
    school: "FAST-NUCES, Islamabad Campus",
    period: "2026 – Present",
    note: "In progress",
  },
  {
    degree: "BS, Software Engineering",
    school: "Mirpur University of Science & Technology (MUST)",
    period: "2018 – 2022",
    note: "CGPA 3.5",
  },
];

export const certifications = [
  "LinkedIn Skill Assessments passed: JavaScript, C++",
  "OBE Training Workshop, FAST-NUCES Islamabad",
  "Frontend Development Internship completion, CodeAlpha",
  "WordPress course, DigiSkills (Oct – Dec 2021)",
  "Fundamentals of Digital Marketing (2020)",
  "Freelancing & Instant Skills course, LWE (2020)",
];

export const leadership = [
  "Co-Event Manager, SES departmental society, MUST (2022)",
  "Award of Excellence for Hosting / Compering (2017)",
  "MUST Inter-Departmental Presentation Contest (2020)",
  "AJ&K Intervarsity Cricket Championships (2019, 2021)",
  "All Azad Kashmir Inter-University Hiking Championship (2021)",
];
