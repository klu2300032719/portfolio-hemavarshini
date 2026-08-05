// Portfolio Constants - Resume Data for Hema Varshini

export const profileData = {
  name: 'Hema Varshini',
  fullName: 'Madineni Hema Varshini',
  title: 'Software Development Engineer',
  email: 'hemavarshiniramesh2005@gmail.com',
  phone: '+91 9494123699',
  github: 'https://github.com/klu2300032719',
  linkedin: 'https://www.linkedin.com/in/madineni-hema-varshini-a337a12b3/',
  location: 'Tenali, Andhra Pradesh, India',
  summary: 'Computer Science undergraduate with hands-on experience in backend and full-stack development using Java, Spring Boot, Python, and SQL. Strong foundation in Data Structures & Algorithms, Object-Oriented Programming, DBMS, and Operating Systems, with practical exposure to REST APIs, relational databases, and distributed systems. AWS and Azure certified; focused on writing clean, scalable, well-tested code and solving ambiguous technical problems.',
}

export const education = [
  {
    id: 1,
    institution: 'KL University',
    degree: 'B.Tech Computer Science',
    duration: '2023 - 2027',
    cgpa: '9.61/10',
    details: 'First year student with outstanding academic performance',
  },
  {
    id: 2,
    institution: 'NRI Junior College',
    degree: 'Class XII',
    duration: '2021 - 2023',
    marks: '96.6%',
    details: 'Completed senior secondary education with distinction',
  },
  {
    id: 3,
    institution: 'Bharath Senior Secondary School',
    degree: 'Class X',
    duration: '2019 - 2021',
    marks: '95%',
    details: 'Completed secondary education with excellence',
  },
]

export const skills = [
  {
    id: 1,
    category: 'Languages',
    items: ['Java', 'Python', 'C', 'JavaScript', 'TypeScript', 'SQL'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    category: 'Core CS',
    items: ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'DBMS', 'Computer Networks'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    category: 'Backend',
    items: ['Spring Boot', 'REST APIs', 'Node.js', 'Express.js'],
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 4,
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'Cassandra'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 6,
    category: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Git'],
    color: 'from-yellow-500 to-orange-500',
  },
  {
    id: 7,
    category: 'Practices',
    items: ['Agile Development', 'Debugging', 'Software Design', 'Collaboration'],
    color: 'from-indigo-500 to-blue-500',
  },
]

export const experience = [
  {
    id: 1,
    title: 'Software Development Intern',
    company: 'APAIMS 2.0 Project',
    duration: '2026 - Present',
    status: 'Current',
    details: [
      'Working on a distributed agricultural information system',
      'Building backend services with Spring Boot and Java',
      'Designing and optimizing database schemas with Cassandra',
      'Contributing to REST API development for mobile and web platforms',
      'Collaborating with team using Agile methodologies',
    ],
    technologies: ['Spring Boot', 'Java', 'Cassandra', 'REST APIs', 'Angular', 'Git'],
    color: 'from-emerald-500 to-teal-500',
  },
]

export const projects = [
  {
    id: 1,
    title: 'Smart Discharge Summary Generator',
    subtitle: 'Multilingual OCR & Medical Text Processing',
    description:
      'Intelligent system that converts scanned, illegible handwritten prescriptions and medical documents into structured, machine-readable multilingual summaries with automated text-to-speech capabilities.',
    problem: 'Handwritten prescriptions are often illegible, leading to medication errors and patient safety risks. Manual transcription is time-consuming and error-prone.',
    solution: 'Implemented an end-to-end OCR pipeline with NLP processing for automatic translation, formatting, and multi-format export (PDF, JSON, XML).',
    features: [
      'Optical Character Recognition (OCR) with high accuracy',
      'Automatic language detection and translation to multiple languages',
      'Structured data extraction and validation',
      'PDF report generation with professional formatting',
      'Text-to-Speech functionality for accessibility',
      'User-friendly React.js dashboard for document management',
    ],
    architecture: {
      frontend: 'React.js, HTML, CSS, Responsive Design',
      backend: 'Java, Spring Boot, REST APIs',
      database: 'MySQL for structured data storage',
      processing: 'OCR library integration, NLP processing',
    },
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'React.js', 'OCR', 'NLP'],
    challenges: [
      'Handling various handwriting styles and document quality variations',
      'Ensuring accurate medical terminology recognition',
      'Optimizing OCR performance for large document batches',
      'Implementing robust error handling and validation',
    ],
    learnings: [
      'Deep understanding of OCR technology and limitations',
      'Experience with NLP libraries and text processing',
      'Full-stack development from database to user interface',
      'Building scalable REST APIs for document processing',
    ],
    images: ['/projects/discharge-summary-1.png', '/projects/discharge-summary-2.png'],
    status: 'Completed',
    featured: true,
  },
  {
    id: 2,
    title: 'GreenCart',
    subtitle: 'DevOps-Enabled E-commerce Platform',
    description:
      'Modern e-commerce platform demonstrating best practices in DevOps, CI/CD pipelines, containerization, and infrastructure automation. Built to showcase cloud-native development and deployment practices.',
    problem: 'Need for a production-ready e-commerce solution with automated deployment, scaling, and monitoring capabilities using modern DevOps practices.',
    solution:
      'Developed a full-stack e-commerce platform with containerized microservices, automated CI/CD pipelines, infrastructure-as-code, and comprehensive monitoring.',
    features: [
      'Product catalog management system',
      'Shopping cart and order processing',
      'User authentication and authorization',
      'Payment gateway integration',
      'Real-time order tracking',
      'Admin dashboard for business analytics',
      'Automated deployment pipelines',
      'Blue-green deployment strategy',
      'Horizontal pod autoscaling',
      'Comprehensive monitoring and logging',
    ],
    architecture: {
      frontend: 'React.js with Tailwind CSS for responsive UI',
      backend: 'Node.js/Express microservices',
      database: 'PostgreSQL for relational data, Redis for caching',
      containerization: 'Docker for application containerization',
      orchestration: 'Kubernetes for container orchestration',
      cicd: 'Jenkins and GitHub Actions for automation',
      infrastructure: 'AWS (EC2, RDS, S3, CloudFront)',
      monitoring: 'Prometheus and Grafana for metrics, ELK stack for logs',
    },
    deployment: {
      strategy: 'Blue-Green Deployment',
      stages: ['Build', 'Test', 'Stage', 'Production'],
      automation: 'Full CI/CD automation with rollback capabilities',
      scaling: 'Auto-scaling based on CPU and memory metrics',
    },
    technologies: [
      'Docker',
      'Kubernetes',
      'Jenkins',
      'GitHub Actions',
      'AWS',
      'Nginx',
      'PostgreSQL',
      'Redis',
      'Node.js',
      'React.js',
      'Terraform',
      'Prometheus',
      'Grafana',
    ],
    challenges: [
      'Designing microservices architecture for scalability',
      'Implementing robust CI/CD pipelines with multiple stages',
      'Managing secrets and security in containerized environment',
      'Setting up comprehensive monitoring and alerting',
      'Optimizing infrastructure costs on cloud',
    ],
    learnings: [
      'End-to-end DevOps workflow and best practices',
      'Containerization and orchestration with Docker and Kubernetes',
      'Infrastructure as Code principles with Terraform',
      'CI/CD automation and deployment strategies',
      'Observability and monitoring in distributed systems',
      'Security practices in cloud-native applications',
    ],
    images: ['/projects/greencart-1.png', '/projects/greencart-2.png'],
    status: 'Featured Project',
    featured: true,
  },
]

export const achievements = [
  {
    id: 1,
    title: 'AWS Certified Cloud Practitioner',
    category: 'Certification',
    date: '2025',
    description: 'AWS Certified Cloud Practitioner credential demonstrating cloud fundamentals knowledge.',
  },
  {
    id: 2,
    title: 'AWS Certified Developer - Associate (DVA-C02)',
    category: 'Certification',
    date: '2025',
    description: 'Advanced AWS certification validating developer-level expertise in AWS services.',
  },
  {
    id: 3,
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    category: 'Certification',
    date: '2024',
    description: 'Microsoft certification demonstrating Azure cloud platform knowledge.',
  },
  {
    id: 4,
    title: 'Advanced to Final Round - Purplle Tech Challenge 2026',
    category: 'Competition',
    date: '2026',
    description: 'Selected as finalist in prestigious Purplle Tech Challenge among hundreds of participants.',
  },
  {
    id: 5,
    title: 'NPTEL Java Programming',
    category: 'Course',
    date: '2024',
    description: 'Completed NPTEL online Java programming course with certification.',
  },
  {
    id: 6,
    title: 'Cambridge Linguaskill English',
    category: 'Certification',
    date: '2023',
    description: 'International English proficiency certification.',
  },
  {
    id: 7,
    title: 'Rajya Puraskar Award',
    category: 'Award',
    date: '2022',
    description: 'State-level award recognizing leadership, discipline, and community service.',
  },
  {
    id: 8,
    title: '25% Tuition Concession',
    category: 'Academic Honor',
    date: '2023',
    description: 'Academic excellence scholarship for outstanding CGPA performance.',
  },
]

export const certifications = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2025',
    credentialId: 'AWS-CLF-C02',
    icon: 'aws',
  },
  {
    name: 'AWS Certified Developer - Associate',
    issuer: 'Amazon Web Services',
    date: '2025',
    credentialId: 'AWS-DVA-C02',
    icon: 'aws',
  },
  {
    name: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    date: '2024',
    credentialId: 'AZ-900',
    icon: 'azure',
  },
  {
    name: 'NPTEL Java Programming',
    issuer: 'NPTEL - IIT Bombay',
    date: '2024',
    credentialId: 'NPTEL-JAVA',
    icon: 'java',
  },
  {
    name: 'Cambridge Linguaskill English',
    issuer: 'Cambridge Assessment',
    date: '2023',
    credentialId: 'LINGUASKILL',
    icon: 'cambridge',
  },
]

export const navigationItems = [
  { id: 'about', label: 'About', icon: '👤', section: 'about' },
  { id: 'skills', label: 'Skills', icon: '⚡', section: 'skills' },
  { id: 'projects', label: 'Projects', icon: '🚀', section: 'projects' },
  { id: 'experience', label: 'Experience', icon: '💼', section: 'experience' },
  { id: 'resume', label: 'Resume', icon: '📄', section: 'resume' },
  { id: 'achievements', label: 'Achievements', icon: '🏆', section: 'achievements' },
  { id: 'contact', label: 'Contact', icon: '📡', section: 'contact' },
]

export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/klu2300032719',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/madineni-hema-varshini-a337a12b3/',
    icon: 'linkedin',
  },
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:hemavarshiniramesh2005@gmail.com',
    icon: 'email',
  },
]

export const resumeUrl = '/Hema_Varshini_Resume.pdf' // Production resume file
