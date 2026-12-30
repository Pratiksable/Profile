// All site content lives here. Edit this file to update the portfolio.
export const profile = {
  name: 'Pratik Sable',
  role: 'SDE-1 at Digantara',
  location: 'Bengaluru, India',
  tagline: 'Software engineer working across frontend and backend, moving into SRE and cloud.',
  about:
    'I work as an SDE-1 across frontend and backend, and I am heading towards Site Reliability Engineering.',
  story:
    'Building for users taught me to care about performance, and backend work showed me what it takes behind the screen. Now I want to go deeper: the cloud infrastructure, pipelines and systems that keep software running. Before this, I founded DineDash, a food-tech startup, and took it from idea to deployment.',
  email: 'pratiksable491@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pratiksable2503/',
  github: 'https://github.com/Pratiksable',
}

// Phrases that type out in the hero
export const phrases = ['Site Reliability.', 'cloud infrastructure.', 'DevOps and automation.']

export const highlights = [
  { value: 'Winner', label: 'National-level hackathon' },
  { value: 'Founder', label: 'DineDash, 2024' },
]

export const skillGroups = [
  { title: 'Cloud and infrastructure', skills: ['AWS', 'Terraform', 'Kubernetes', 'Docker', 'Linux'] },
  { title: 'Monitoring', skills: ['Prometheus', 'Grafana'] },
  { title: 'Languages', skills: ['Go', 'Python', 'TypeScript'] },
  { title: 'Delivery and web', skills: ['CI/CD Pipelines', 'GitHub Actions', 'React'] },
]

// Newest first, both for companies and for the roles inside them
export const experience = [
  {
    company: 'Digantara',
    current: true,
    roles: [
      {
        title: 'SDE-1',
        period: 'Nov 2025 – Present',
        points: ['Building scalable, high-performance web applications with React and TypeScript.',
          'Working on the backend as well as the frontend.'],
      },
      {
        title: 'Software Intern',
        period: 'May 2025 – Nov 2025',
        points: [
          'Built responsive, data-driven interfaces with product and backend teams.',
          'Optimised UI components and improved load times.',
          'Assisted in code reviews, Git workflows and deployment readiness.',
        ],
      },
    ],
  },
  {
    company: 'DineDash',
    current: false,
    roles: [
      {
        title: 'Founder',
        period: 'Feb 2024 – Sep 2024',
        points: [
          'Designed the application architecture and led development from idea to deployment.',
          'Led a small cross-functional team across UI/UX, performance and releases.',
        ],
      },
    ],
  },
  {
    company: 'Inilax',
    current: false,
    roles: [
      {
        title: 'Frontend Web Developer',
        period: 'Oct 2023 – Nov 2023',
        points: ['Built responsive pages and reusable components for a learning management system.'],
      },
    ],
  },
]

// To add a project, copy a block. Put screenshots in public/projects and set `image`.
// Without an image, the `flow` steps are drawn instead.
// The buttons on the image appear only when `github` or `live` has a URL.
export const projects = [
  {
    name: 'Job Scheduler Service',
    kind: 'Full-stack microservice',
    description: 'Schedule, manage and visualise jobs, with a FastAPI backend and a React dashboard.',
    points: [
      'Runs jobs at set intervals with APScheduler, behind a REST API with full CRUD.',
      'Stores data with SQLAlchemy and SQLite, with Alembic migrations.',
      'Calendar view of scheduled jobs; UI built on the TailAdmin template.',
    ],
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite'],
    image: 'projects/job-scheduler.png',
    flow: [],
    github: 'https://github.com/Pratiksable/JobScheduler',
    live: '', // add the deployed URL to show the Live button
  },
  {
    name: 'This portfolio',
    kind: 'Personal project',
    description: 'An interactive 3D site with a dotted globe and my toolkit in orbit around it.',
    points: [
      'Real-time 3D globe with continents drawn as dots from a water map.',
      'Loads the 3D code separately so the text appears first.',
    ],
    tags: ['React', 'TypeScript', 'Three.js'],
    image: 'projects/portfolio.png',
    flow: [],
    github: '',
    live: '', // add the deployed URL to show the Live button
  },
]

export const education = {
  school: 'BMS Institute of Technology and Management',
  degree: 'B.E. in Information Science and Engineering',
  period: '2021 – 2025',
}
