import { SkillItem, EducationItem, ProjectItem, ContactInfo, StatItem, NavItem } from '../types';

export const PERSONAL_INFO = {
  name: "Ramprasad M N",
  role: "CSE (Data Science) Student",
  degree: "B.E. – Computer Science and Engineering (Data Science)",
  college: "Alva’s Institute of Engineering and Technology",
  currentSemester: "5th Semester",
  cgpa: "7.6",
  email: "ramprasadmn@gmail.com",
  phone: "9449696754",
  languages: ["Kannada", "English"],
  bioIntro: "I'm a Computer Science and Engineering student specializing in Data Science, passionate about learning technology, programming, data, and building practical projects.",
  aboutText: "I'm Ramprasad M N, a Computer Science and Engineering student specializing in Data Science at Alva’s Institute of Engineering and Technology. I am currently in my 5th semester and continuously developing my programming and technical skills. I am interested in data science, machine learning, computer vision, and practical technology projects. I enjoy learning new concepts and applying them to real-world problems.",
  resumePdfUrl: "/resume.pdf"
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Resume", href: "#resume", id: "resume" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const STATS: StatItem[] = [
  {
    id: "cgpa",
    value: "7.6",
    label: "Current CGPA",
    sublabel: "Academic Performance"
  },
  {
    id: "semester",
    value: "5th",
    label: "Semester",
    sublabel: "B.E. Degree Track"
  },
  {
    id: "specialization",
    value: "Data Science",
    label: "Specialization",
    sublabel: "Computer Science & Eng."
  },
  {
    id: "languages",
    value: "2",
    label: "Core Languages",
    sublabel: "Python & C"
  }
];

export const SKILLS: SkillItem[] = [
  // Programming
  {
    id: "python",
    name: "Python",
    category: "Programming",
    level: "Developing",
    iconName: "Code2",
    description: "Core programming, scripting, data manipulation, and image processing workflows."
  },
  {
    id: "c-lang",
    name: "C",
    category: "Programming",
    level: "Familiar",
    iconName: "Terminal",
    description: "Procedural programming principles, syntax foundations, and memory concepts."
  },
  
  // Data & Development
  {
    id: "sql",
    name: "SQL",
    category: "Data & Development",
    level: "Learning",
    iconName: "Database",
    description: "Relational database querying, filtering, and data extraction concepts."
  },
  {
    id: "excel",
    name: "Excel",
    category: "Data & Development",
    level: "Familiar",
    iconName: "Sheet",
    description: "Data organization, tabular computation, and spreadsheet workflows."
  },

  // Data Science
  {
    id: "ds-fundamentals",
    name: "Data Science Fundamentals",
    category: "Data Science",
    level: "Developing",
    iconName: "BrainCircuit",
    description: "Data handling, analytical thinking, feature preparation, and problem modeling."
  },
  {
    id: "ml-fundamentals",
    name: "Machine Learning Fundamentals",
    category: "Data Science",
    level: "Learning",
    iconName: "Cpu",
    description: "Foundational ML algorithms, supervised concepts, and model workflows."
  },

  // Computer Vision
  {
    id: "opencv",
    name: "OpenCV",
    category: "Computer Vision",
    level: "Developing",
    iconName: "Eye",
    description: "Image transformation, filtering matrices, color space operations, and edge detection."
  },
  {
    id: "edge-detection",
    name: "Edge Detection",
    category: "Computer Vision",
    level: "Developing",
    iconName: "Scan",
    description: "Canny, Sobel gradient techniques, thresholding, and boundary detection algorithms."
  },
  {
    id: "jetson-nano",
    name: "NVIDIA Jetson Nano",
    category: "Computer Vision",
    level: "Familiar",
    iconName: "CircuitBoard",
    description: "Embedded AI hardware setup, running lightweight OpenCV scripts on embedded Linux."
  }
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: "be-cse-ds",
    degree: "B.E. – Computer Science and Engineering (Data Science)",
    institution: "Alva’s Institute of Engineering and Technology",
    score: "7.6 CGPA",
    scoreLabel: "Cumulative GPA",
    currentStatus: "Current (5th Semester)",
    field: "Data Science & Computer Science",
    highlights: [
      "Specializing in Data Science with core focus on algorithms, data processing, and machine learning fundamentals.",
      "Hands-on coursework in computer vision, database systems, and practical programming applications."
    ]
  },
  {
    id: "puc",
    degree: "PUC – PCMB (Physics, Chemistry, Mathematics, Biology)",
    institution: "Government College, Thirthahalli",
    score: "70%",
    scoreLabel: "Final Aggregate Score",
    field: "Pre-University Science",
    highlights: [
      "Built strong analytical, mathematical, and scientific fundamentals in physics and mathematics.",
      "Prepared foundational analytical problem-solving skills for engineering studies."
    ]
  },
  {
    id: "sslc",
    degree: "SSLC (Secondary School Leaving Certificate)",
    institution: "Government High School, Kattehakkalu",
    score: "82%",
    scoreLabel: "Board Exam Percentage",
    field: "General Secondary Education",
    highlights: [
      "Achieved distinction grade (82%) with consistent academic discipline.",
      "Developed early aptitude for mathematics, science, and computer literacy."
    ]
  }
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "jetson-edge-detection",
    title: "Edge Detection Using NVIDIA Jetson Nano",
    tagline: "Embedded Computer Vision & Image Processing",
    description: "Developed an edge detection application using the NVIDIA Jetson Nano development kit. The project focuses on computer vision and image processing to identify edges in images or video using OpenCV-based techniques.",
    technologies: [
      "Python",
      "OpenCV",
      "NVIDIA Jetson Nano",
      "Computer Vision",
      "Image Processing"
    ],
    hardware: [
      "NVIDIA Jetson Nano Developer Kit",
      "Linux (Tegra Ubuntu OS)",
      "Camera Module / Video Stream"
    ],
    githubUrl: "#",
    demoUrl: "#",
    keyPoints: [
      "Implemented Sobel and Canny edge detection algorithms leveraging OpenCV on Python.",
      "Executed image matrix filtering directly on the embedded NVIDIA Jetson Nano development environment.",
      "Explored real-time boundary and shape detection pipelines for edge-computing applications."
    ]
  }
];

export const CONTACT_DATA: ContactInfo = {
  email: "ramprasadmn@gmail.com",
  phone: "9449696754",
  github: "https://github.com", // Placeholder URL as requested
  linkedin: "https://linkedin.com", // Placeholder URL as requested
  location: "Karnataka, India",
  languages: ["Kannada", "English"]
};
