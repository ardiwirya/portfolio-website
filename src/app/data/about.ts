import type { AboutItem } from "./types";

export const SKILLS_DATA: AboutItem[] = [
  {
    title: "Front-End Web Development",
    language:
      "Angular, Ionic, TypeScript, JavaScript, React, Next.js, Tailwind CSS",
    totalDuration: "Primary Focus",
  },
  {
    title: "Back-End Development",
    language: "Node.js, Express.js, REST API, JWT, PostgreSQL, MySQL, Supabase",
    totalDuration: "Working Knowledge",
  },
  {
    title: "Data & Analytics",
    language:
      "Python, Data Mining, Machine Learning, Data Analysis, Isolation Forest",
    totalDuration: "Academic Experience",
  },
  {
    title: "Tools & Testing",
    language: "Git, GitHub, Postman, Jest, AI-assisted development",
    totalDuration: "Development Tools",
  },
  {
    title: "Soft Skills",
    language:
      "Teamwork, Leadership, Client Communication, Technical Troubleshooting, Cross-Cultural Communication",
    totalDuration: "Professional Skills",
  },
  {
    title: "Languages",
    language: "Bahasa Indonesia (native), English (TOEFL ITP 483)",
  },
];

export const EXPERIENCE_DATA: AboutItem[] = [
  {
    title: "Frontend Developer (Apprenticeship)",
    institution: "PT Bakrie Autoparts",
    date: "Sep 2026 - Present",
    highlights: [
      "Develop frontend features for ERIS, a centralized enterprise platform that brings together multiple departmental applications, modules, and submodules using Angular, Ionic, and TypeScript.",
      "Implement role-based navigation, authentication flows, and route guards across applications and nested modules.",
      "Integrate REST APIs for user administration, role and permission management, and employee records.",
      "Build and refine HR interfaces, including organizational charts, employee profiles, and recruitment assessments.",
      "Improve frontend maintainability through reusable components, shared styles, and responsive interfaces.",
    ],
  },
  {
    title: "Software Engineer",
    institution: "Independent client work",
    date: "Jul 2023 - Aug 2026",
    highlights: [
      "Built a CMS that village staff could use to manage resident profiles, update demographic data, and publish local news.",
      "Worked directly with clients from the first brief through delivery and maintained their websites using HTML, CSS, and JavaScript.",
    ],
  },
  {
    title: "Certified Independent Study in Web Development",
    institution: "Kampus Merdeka / Dicoding Indonesia — Remote",
    date: "Aug - Dec 2023",
    totalDuration: "918 hours",
    highlights: [
      "Built responsive web applications and wrote REST APIs in Node.js as part of the frontend and backend curriculum.",
    ],
  },
];

export const ORGANIZATIONS_DATA: AboutItem[] = [
  {
    title: "Secretary General & Project Leader",
    institution: "UKM LDK Al-Kautsar, Malikussaleh University",
    date: "Jan - Dec 2024",
    totalDuration: "12 months",
    description: "Managed administration and evaluations for more than 25 activities alongside leading the international collaboration program.",
  },
  {
    title: "Project Lead International Collaboration Mobility Students",
    institution:
      "Universitas Malikussaleh and Universiti Sultan Zainal Abidin (UniSZA), Malaysia",
    date: "2024",
    totalDuration: "2-Day International Program",
    description:
      "Led a cross-cultural collaboration program between Universitas Malikussaleh (Indonesia) and Universiti Sultan Zainal Abidin (Malaysia), coordinating international seminars and academic exchange activities for more than 250 participants.",
  },
];

export const HONOR_AWARDS_DATA: AboutItem[] = [
  {
    title: "Published Paper & Presenter",
    institution:
      "Seminar Nasional Teknologi Informasi dan Teknik Informatika (SENASTIKA) 2024",
    monthYear: "2024",
    description:
      'Co-authored and presented "Comparison of Accuracy of Household Electricity Consumption Prediction Using Single Exponential Smoothing and Single Moving Average Methods" at SENASTIKA 2024.',
  },
];

export const eventPhotos = [
  {
    src: "/images/events/campus-talkshow.webp",
    height: 667,
    alt: "Ardi speaking into a microphone at the lectern.",
    caption: "Campus talkshow on balancing studies and student organizations",
  },
  {
    src: "/images/events/pijak-launch.webp",
    height: 563,
    alt: "Ardi standing beside the Dicoding and IBM SkillsBuild event banner.",
    caption: "Pijak 2027 launch",
  },
];
