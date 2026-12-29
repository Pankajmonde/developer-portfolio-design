export interface Project {
  id: string
  title: string
  description: string
  highlights: string[]
  tags: string[]
  demoUrl?: string
  githubUrl?: string
  preview?: { src: string; width: number; height: number }
  summary: string
}

export const projects: Project[] = [
    {
       id: "EXP_001",
      title: "GeminiStream",
      summary: "An AI writing assistant with real-time chat and web search.",
      preview: { src: "/projects/geministream/workspace.png", width: 1847, height: 925 },
      description: "Real-Time AI Writing Assistant & Chat Platform.",
      highlights: [
        "Built a full-stack real-time chat application integrating Stream Chat SDK for instant messaging, user presence tracking, and custom indicator events",
        "Implemented an agentic AI assistant using the Google Gen AI SDK (Gemini) to act as a collaborative writing coach inside chat channels",
        "Integrated live web search grounding via Tavily API, enabling the AI agent to dynamically query external sources and synthesize up-to-date responses",
        "Architected backend agent lifecycle management with Node.js/Express, incorporating token generation (JWT) and automatic session cleanup for inactive agents",
      ],
      tags: ["React", "Node.js", "TypeScript", "Gemini API", "Stream Chat SDK", "Express", "Tavily API"],
      demoUrl: "https://realtimechatassistant.vercel.app/",
      githubUrl: "https://github.com/Pankajmonde/ai-chat",
    },
   {
  "id": "EXP_002",
  "title": "URL Shortener",
  "summary": "A Spring Boot service for creating and sharing short links.",
  "preview": { "src": "/projects/url-shortener/form.png", "width": 1072, "height": 735 },
  "description": "Production-ready Spring Boot microservice for shortening long URLs with collision-resistant code generation, idempotent creation, and automatic redirects, deployed on Render with cloud-portable database configuration.",
  "highlights": [
    "Built a Spring Boot web app with Thymeleaf UI where users shorten URLs and get unique 6-character Base62 codes generated via SecureRandom with a retry-loop collision guard",
    "Implemented idempotent URL creation — duplicate long URLs return the existing short code instead of creating redundant database rows, using a unique-constraint-backed lookup",
    "Configured environment-variable-driven database settings (DB_URL, DB_USERNAME, DB_PASSWORD, DB_DIALECT) for seamless local MySQL development and zero-code cloud PostgreSQL deployment on Render",
    "Delivered responsive single-page interface with dynamic result display, one-click copy-to-clipboard, and validation-driven error handling on the form"
  ],
  "tags": [
    "Java 17",
    "Spring Boot",
    "Spring Data JPA",
    "Hibernate",
    "MySQL",
    "PostgreSQL",
    "Thymeleaf",
    "Gradle",
    "Render",
    "Git"
  ],
  "demoUrl": "https://url-shortner-l0q1.onrender.com/",
  "githubUrl": "https://github.com/Pankajmonde/Url-Shortner"
},
    {
     id: "EXP_003",
      title: "CardioAI",
      summary: "A machine learning application for heart sound analysis.",
      preview: { src: "/projects/cardioai/landing.png", width: 1888, height: 918 },
      description: "Full-stack machine learning web application analyzing heart sound recordings (Phonocardiogram/PCG signals) to screen for cardiovascular pathological abnormalities.",
      highlights: [
        "Multi-domain feature fusion engine extracting 40 spectral, GLCM texture, and statistical acoustic dimensions",
        "ANOVA-based feature selection utilizing F-statistic ranking to select top predictive biomarkers",
        "Multi-Kernel Support Vector Machine (SVM) ensemble classifier achieving 98.2% benchmark accuracy",
        "Interactive clinical dashboard featuring real-time audio visualization using WaveSurfer.js",
        "Explainable AI (XAI) biomarkers mapped on interactive radar charts using Chart.js",
        "Secure SQLite database logging for patient histories with html2canvas and jsPDF export reporting",
      ],
      tags: ["Machine Learning", "Python", "Flask", "SVM Classifier", "Signal Processing", "SQLite", "WaveSurfer.js"],
      githubUrl: "https://github.com/Pankajmonde/cardiovascular-disease-classfication",
    },
    {
      id: "EXP_004",
      title: "Doctor Appointment Management System",
      summary: "A full-stack system for scheduling and tracking appointments.",
      description: "Full-stack transactional system with workflow-based architecture.",
      highlights: [
        "Patient and doctor modules",
        "Appointment scheduling and tracking",
        "Secure backend using PHP and MySQL",
        "Real-world CRUD operations",
      ],
      tags: ["PHP", "MySQL", "Full-stack", "Web App"],
      githubUrl: "https://github.com/yourusername/doctor-appointment",
    },
  ]
