import type { Role } from './types.ts';

/** Newest first. The career chart, the list and the search index all read from here. */
export const roles: Role[] = [
  {
    id: 'technology-innovations',
    title: 'AI Software Engineer',
    org: 'Technology Innovations',
    start: '2026-08',
    mode: 'Part-time, remote',
    kind: 'work',
    points: [
      'Build PACIP (Marzouq), covering the customer app, admin portal, backend API and automated menu capture.',
      'Developed the backend with Node.js, Prisma and PostgreSQL: import and validation, meal matching, scheduled jobs and Arabic-aware search across more than 2,200 meals.',
      'Built the customer app and admin website in Flutter, with full right-to-left Arabic support.',
      'Evaluated LLM agents and UiPath for data capture, then built an in-house Android automation that recovers from failed runs by itself.',
      'Maintain more than 2,400 automated tests across three repositories with GitHub Actions.',
    ],
    stack: ['Flutter', 'Node.js', 'PostgreSQL', 'Prisma', 'Appium', 'GitHub Actions'],
  },
  {
    // From the previous portfolio; not listed on the December 2026 CV.
    id: 'career-180',
    title: 'Backend Developer Intern',
    org: 'Career 180, Learn It',
    start: '2026-07',
    end: '2026-09',
    kind: 'training',
    points: [
      'Developed REST APIs with .NET, including authentication and Swagger documentation.',
      'Worked with Entity Framework Core and SQL Server, and applied design patterns, error handling and logging.',
    ],
    stack: ['C#', '.NET', 'Entity Framework Core', 'SQL Server'],
  },
  {
    id: 'prodigy-infotech',
    title: 'Machine Learning Trainee',
    org: 'Prodigy InfoTech',
    start: '2025-05',
    end: '2025-06',
    kind: 'training',
    points: [
      'Delivered five machine learning and deep learning projects: image classification, gesture recognition, clustering and regression.',
      'Built preprocessing and feature-engineering steps, evaluated the models and tuned their hyperparameters.',
    ],
    stack: ['Python', 'Scikit-learn', 'TensorFlow', 'PyTorch'],
  },
  {
    // From the previous portfolio; not listed on the December 2026 CV.
    id: 'zewail-city',
    title: 'AI and Applications Training',
    org: 'Zewail City of Science and Technology',
    start: '2023-08',
    end: '2023-11',
    kind: 'training',
    points: ['Built AI applications in Python covering convolutional and recurrent networks, chatbots and computer vision.'],
    stack: ['Python', 'TensorFlow', 'PyTorch'],
  },
  {
    id: 'iti',
    title: 'Software Testing and QA Intern',
    org: 'Information Technology Institute (ITI)',
    start: '2023-07',
    end: '2023-08',
    kind: 'training',
    points: ['Trained in software testing and quality assurance.'],
  },
  {
    id: 'acm-ascis',
    title: 'Problem Solver',
    org: 'ACM ASCIS training program',
    start: '2023-06',
    end: '2023-08',
    kind: 'training',
    points: ['Competitive programming training in algorithms and data structures.'],
  },
  {
    id: 'aou-frontend',
    title: 'Front-End Web Development Intern',
    org: 'Arab Open University',
    start: '2022-04',
    end: '2022-07',
    kind: 'training',
    points: [
      'Awarded Top Achiever of the front-end web development program.',
      'Built responsive interfaces and connected them to REST APIs.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'],
  },
];

export const education: Role = {
  id: 'degree',
  title: 'B.Sc. in Computer Science',
  org: 'Arab Open University, Cairo',
  start: '2020-09',
  end: '2025-03',
  kind: 'study',
  points: ['Graduation project: Multiple Disease Prediction, graded Excellent.'],
};
