export const HERO_CONTENT = "Building scalable systems from code to cloud. DevOps & Cloud Engineer | Full-Stack Developer. Passionate about automating deployments, optimizing cloud infrastructure, and developing robust web applications with modern technologies.";

export const ABOUT_TEXT = "I design, automate, and deploy systems that turn code into production-grade reality. My journey began with full-stack development—building web apps with Java, React, and Node.js. Over time, that foundation evolved into a passion for DevOps and Cloud Engineering, where I now focus on crafting scalable infrastructure, clean CI/CD pipelines, and resilient deployments. I work across AWS and OCI, orchestrate containers with Docker and Kubernetes, and define infrastructure with Terraform, Ansible, and CloudFormation. Behind the command line, I'm equally comfortable in version control and workflow automation, using Git, GitHub, GitLab CI/CD, CodePipeline, and Bash scripting to bridge collaboration and delivery. For me, DevOps isn't just about speed—it's about precision, repeatability, and creating systems that empower developers to ship confidently and innovate faster.";

export const SKILLS = [
  // Cloud
  { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', category: 'cloud', level: 90 },
  { name: 'OCI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg', category: 'cloud', level: 90 },

  // Containers
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', category: 'containers', level: 90 },
  { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', category: 'containers', level: 90 },

  // Infrastructure
  { name: 'Terraform', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg', category: 'infrastructure', level: 90 },
  { name: 'Ansible', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original-wordmark.svg', category: 'infrastructure', level: 90 },
  { name: 'AWS CloudFormation', icon: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/awscloudformation.svg', category: 'infrastructure', level: 90 },

  // DevOps / Automation
  { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-plain.svg', category: 'devops', level: 90 },
  { name: 'Jenkins', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-plain.svg', category: 'devops', level: 90 },
  { name: 'GitHub Actions', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', category: 'devops', level: 90 },
  { name: 'GitLab CI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg', category: 'devops', level: 90 },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', category: 'devops', level: 90 },
  { name: 'AWS CodePipeline', icon: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/awscodepipeline.svg', category: 'devops', level: 90 },
  { name: 'AWS CodeBuild', icon: 'https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/awscodebuild.svg', category: 'devops', level: 90 },
  { name: 'Bash Scripting', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg', category: 'devops', level: 90 },

  // Development
  { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', category: 'development', level: 90 },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg', category: 'development', level: 90 },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg', category: 'development', level: 90 },
  { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'development', level: 90 },
  { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg', category: 'development', level: 90 },
  { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg', category: 'development', level: 90 },

  // Databases
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', category: 'database', level: 90 },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', category: 'database', level: 90 },
  { name: 'Oracle SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg', category: 'database', level: 90 },
];

export const PROJECTS = [
  {
    title: 'Amazon Clone — EKS & ArgoCD Deployment',
    image: '/amazonclone.png',
    description: 'Deployed a production-grade Amazon Clone on AWS EKS with full GitOps automation via ArgoCD. Integrated CI/CD pipelines using GitHub Actions, containerized microservices with Docker, and managed configuration using Kustomize for seamless auto-sync deployments.',
    technologies: ['AWS EKS', 'Kubernetes', 'ArgoCD', 'GitHub Actions', 'Kustomize', 'Docker', 'Terraform'],
    category: 'devops',
    githubLink: 'https://github.com/GeoAziz/DevOps-Amazon',
    websiteLink: '',
  },
  {
    title: 'Next.js CI/CD Pipeline with Docker & Kubernetes',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Developed and containerized a Next.js application, deploying it to Kubernetes clusters using GitHub Actions for automated CI/CD. Implemented multi-stage Docker builds, health probes, resource limits, and rolling updates for high availability.',
    technologies: ['Next.js', 'Docker', 'Kubernetes', 'GitHub Actions', 'GHCR'],
    category: 'devops',
    githubLink: 'https://github.com/neerajnakka/nextjs-docker-kubernetes-app',
    websiteLink: '',
  },
  {
    title: 'Realtime Chat App — MERN + Socket.IO',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Developed a real-time chat application using the MERN stack with Socket.IO for instant communication. Implemented custom hooks and Zustand for efficient state management. Dockerized for deployment.',
    technologies: ['React', 'Node', 'Express', 'MongoDB', 'Socket.IO', 'Zustand', 'Docker'],
    category: 'fullstack',
    githubLink: 'https://github.com/GeoAziz/Real-Time-MERN-Hub',
    websiteLink: 'https://mern-chatapp-rfj5.onrender.com/',
  },
  {
    title: 'Cloud Infrastructure Automation',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Automated AWS infrastructure provisioning using Terraform with reusable modules for EC2, VPC, and S3. Integrated CI/CD with GitHub Actions for continuous deployment of cloud environments.',
    technologies: ['AWS', 'Terraform', 'GitHub Actions', 'EC2', 'S3'],
    category: 'devops',
    githubLink: 'https://github.com/neerajnakka',
    websiteLink: '',
  },
  {
    title: 'Netflix Clone using React',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Built a Netflix clone with React, Tailwind CSS, and Firebase. Integrated React Router for seamless navigation and Firebase for authentication.',
    technologies: ['React', 'Tailwind CSS', 'Firebase'],
    category: 'fullstack',
    githubLink: 'https://github.com/GeoAziz/Netflix-Clone-Devops',
    websiteLink: 'https://netflix-clone-wi5g.onrender.com/',
  },
  {
    title: 'Modern Portfolio with 3D Animations',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Designed and developed a modern portfolio website featuring smooth animations, 3D effects powered by Three.js, and a sleek user interface. Leveraged Tailwind CSS for responsive design, React for dynamic interactivity, and Zustand for state management. The site incorporates Framer Motion for fluid transitions.',
    technologies: ['React', 'Three.js', 'Tailwind CSS', 'Framer Motion', 'Zustand', 'HTML', 'CSS'],
    category: 'fullstack',
    githubLink: 'https://github.com/neerajnakka/Neeraj_Portfolio',
    websiteLink: 'https://neerajnakka.onrender.com/',
  },
  {
    title: 'Portfolio Website',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Dynamic React portfolio showcasing projects with Tailwind CSS design and Framer Motion animations.',
    technologies: ['Tailwind CSS', 'React.js', 'React Router Dom', 'Framer Motion'],
    category: 'fullstack',
    githubLink: 'https://github.com/neerajnakka/PortFolio_React/tree/master',
    websiteLink: 'https://neerajchandra.onrender.com/',
  },
  {
    title: 'AI Content Repurposer — Transform Long-Form Content Into Short-Form Assets',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Built a Next.js content workspace that helps users turn articles, transcripts, and long-form ideas into Twitter/X threads, LinkedIn posts, email newsletters, and short video scripts using AI. Includes credit-based generation, secure auth, dashboard workflows, and generation history tracking.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Tailwind CSS', 'Genkit AI', 'Stripe', 'Authentication'],
    category: 'fullstack',
    githubLink: 'https://github.com/GeoAziz/AI-Content-Repurposer',
    websiteLink: '',
  },
  {
    title: 'PropMail AI — AI Email Assistant for Real Estate',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    description: 'Built an AI-powered email drafting platform for real estate professionals with context-aware outreach, objection handling, offer follow-ups, and template marketplace workflows. Includes Genkit-powered multi-model fallbacks, secure auth, detailed usage tracking, and Stripe-powered billing.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Genkit AI', 'Tailwind CSS', 'Stripe', 'PostHog', 'Sentry'],
    category: 'fullstack',
    githubLink: 'https://github.com/kernelghost/PropMail-AI',
    websiteLink: '',
  },
  {
    title: 'ZilaCart — Multi-Vendor Marketplace for Kenya',
    image: '/zilacart-cover.jpg',
    description: 'Built a multi-vendor marketplace for Kenya with customer, vendor, and admin portals for product moderation, order management, payouts, and refunds. Includes an AI-powered customer support chatbot.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Genkit AI', 'Tailwind CSS', 'Redis', 'Docker', 'Kubernetes', 'Terraform'],
    category: 'fullstack',
    githubLink: 'https://github.com/GeoAziz/mart',
    websiteLink: '',
  },
  {
    title: 'BioScan — AI-Powered Biometric Monitoring',
    image: '/bioscan-cover.png',
    description: 'Real-time holographic dashboard for monitoring patient vitals with AI-powered triage, health summaries, and proactive recommendations. Features emergency alerts, timeline analysis, and secure authentication with Firebase.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Firebase', 'Genkit AI', 'Google Vertex AI', 'Docker'],
    category: 'fullstack',
    githubLink: 'https://github.com/kernelghost/Bioscan',
    websiteLink: '',
  },
  {
    title: 'AlphaForge — AI Trading Intelligence Platform',
    image: '/alphaforge-cover.png',
    description: 'Institutional-grade trading platform for crypto and forex with AI-generated signals, paper trading, backtesting, and strategy marketplace. Real-time analytics, portfolio management, and risk metrics for retail traders.',
    technologies: ['Next.js', 'React', 'FastAPI', 'PostgreSQL', 'Redis', 'Genkit AI', 'Tailwind CSS', 'shadcn/ui'],
    category: 'fullstack',
    githubLink: 'https://github.com/kernelghost/alphaforge',
    websiteLink: '',
  },
];

export const CONTACT = {
  address: 'Nairobi, Kenya',
  phoneNo: '0708662185',
  email: 'elvismishael8@gmail.com',
  social: {
    github: 'https://github.com/GeoAziz/',
    linkedin: 'http://www.linkedin.com/in/elvis-mishael-ba192725b',
    twitter: '',
  }
};

export const SKILLS_BY_CATEGORY = {
  cloud: SKILLS.filter(skill => skill.category === 'cloud'),
  containers: SKILLS.filter(skill => skill.category === 'containers'),
  infrastructure: SKILLS.filter(skill => skill.category === 'infrastructure'),
  devops: SKILLS.filter(skill => skill.category === 'devops'),
  development: SKILLS.filter(skill => skill.category === 'development'),
  database: SKILLS.filter(skill => skill.category === 'database'),
};

export const PROJECTS_BY_CATEGORY = {
  all: PROJECTS,
  devops: PROJECTS.filter(project => project.category === 'devops'),
  fullstack: PROJECTS.filter(project => project.category === 'fullstack'),
};
