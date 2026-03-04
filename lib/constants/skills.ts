// Skills taxonomy for suggestions

export const TECHNICAL_SKILLS = [
  // Programming Languages
  "Python",
  "JavaScript",
  "TypeScript",
  "Java",
  "C++",
  "C#",
  "Go",
  "Rust",
  "PHP",
  "Ruby",
  "Swift",
  "Kotlin",
  "SQL",
  "R",
  "MATLAB",

  // Web Development
  "React",
  "Vue.js",
  "Angular",
  "Next.js",
  "Node.js",
  "Express.js",
  "Django",
  "Flask",
  "Laravel",
  "Spring Boot",
  "HTML/CSS",
  "Tailwind CSS",
  "REST API",
  "GraphQL",

  // Mobile Development
  "React Native",
  "Flutter",
  "Android Development",
  "iOS Development",

  // Data & AI
  "Machine Learning",
  "Deep Learning",
  "Data Analysis",
  "Data Visualization",
  "TensorFlow",
  "PyTorch",
  "Pandas",
  "NumPy",
  "Tableau",
  "Power BI",
  "Big Data",
  "Spark",
  "Hadoop",

  // Cloud & DevOps
  "AWS",
  "Google Cloud",
  "Azure",
  "Docker",
  "Kubernetes",
  "CI/CD",
  "Linux",
  "Git",
  "DevOps",
  "Cloud Computing",

  // Design
  "UI/UX Design",
  "Figma",
  "Adobe XD",
  "Photoshop",
  "Illustrator",
  "Video Editing",
  "Motion Graphics",
  "Canva",

  // Business Tools
  "Microsoft Office",
  "Google Workspace",
  "SAP",
  "Salesforce",
  "HubSpot",
  "Jira",
  "Trello",
  "Notion",
  "Slack",

  // Other Technical
  "SEO",
  "Digital Marketing",
  "Social Media Marketing",
  "Content Management",
  "Project Management",
  "Business Analysis",
  "Financial Modeling",
  "Accounting Software",
] as const;

export const SOFT_SKILLS = [
  // Communication
  "Komunikasi Efektif",
  "Public Speaking",
  "Presentasi",
  "Negosiasi",
  "Active Listening",
  "Penulisan Kreatif",
  "Storytelling",

  // Leadership & Teamwork
  "Kepemimpinan",
  "Kerja Tim",
  "Koordinasi Tim",
  "Delegasi",
  "Conflict Resolution",
  "Mentoring",
  "Coaching",

  // Problem Solving
  "Problem Solving",
  "Critical Thinking",
  "Analytical Thinking",
  "Decision Making",
  "Creative Problem Solving",
  "Strategic Planning",

  // Personal Development
  "Time Management",
  "Self-Motivation",
  "Adaptability",
  "Growth Mindset",
  "Continuous Learning",
  "Stress Management",
  "Emotional Intelligence",

  // Work Ethic
  "Integritas",
  "Disiplin",
  "Tanggung Jawab",
  "Keandalan",
  "Detail-Oriented",
  "Multitasking",

  // Interpersonal
  "Networking",
  "Relationship Building",
  "Cultural Awareness",
  "Empati",
  "Collaboration",
  "Customer Service",

  // Creativity
  "Kreativitas",
  "Inovasi",
  "Design Thinking",
  "Ideation",
] as const;

export const INTERESTS = [
  // Technology
  "Teknologi",
  "Startup",
  "Programming",
  "AI & Machine Learning",
  "Blockchain",
  "IoT",

  // Business & Finance
  "Entrepreneurship",
  "Investasi",
  "Personal Finance",
  "E-commerce",
  "Business Development",

  // Creative & Arts
  "Desain Grafis",
  "Fotografi",
  "Videografi",
  "Musik",
  "Seni",
  "Writing",

  // Social & Community
  "Volunteering",
  "Community Service",
  "Teaching",
  "Mentoring",
  "Social Impact",

  // Personal Development
  "Self-Improvement",
  "Leadership",
  "Public Speaking",
  "Career Development",

  // Hobbies
  "Gaming",
  "Sports",
  "Traveling",
  "Cooking",
  "Reading",
  "Podcasting",
  "Blogging",

  // Causes
  "Sustainability",
  "Environmental Issues",
  "Education",
  "Health & Wellness",
  "Mental Health Awareness",
  "Women Empowerment",
  "Youth Development",
] as const;

export const VALUES = [
  // Professional Values
  "Integritas",
  "Profesionalisme",
  "Inovasi",
  "Excellence",
  "Accountability",
  "Transparansi",

  // Social Values
  "Kolaborasi",
  "Inklusivitas",
  "Diversity",
  "Community Impact",
  "Social Responsibility",

  // Personal Values
  "Kreativitas",
  "Curiosity",
  "Authenticity",
  "Continuous Learning",
  "Work-Life Balance",
  "Family",

  // Work Values
  "Quality",
  "Efficiency",
  "Sustainability",
  "Growth",
  "Impact",
  "Purpose",
] as const;

export type TechnicalSkill = (typeof TECHNICAL_SKILLS)[number];
export type SoftSkill = (typeof SOFT_SKILLS)[number];
export type Interest = (typeof INTERESTS)[number];
export type Value = (typeof VALUES)[number];
