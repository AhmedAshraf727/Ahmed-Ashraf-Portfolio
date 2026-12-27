import type { SkillGroup } from './types.ts';

/**
 * `usedIn` holds ids of projects, roles or certificates. The skills section
 * shows them as evidence. An empty list means "on the CV, no example here".
 */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Language models',
    skills: [
      { name: 'Retrieval-augmented generation', usedIn: ['document-intelligence', 'ibm-genai'] },
      { name: 'LLM integration', usedIn: ['document-intelligence', 'symptom-chatbot', 'pacip', 'ibm-genai'] },
      { name: 'Semantic Kernel', usedIn: ['document-intelligence'] },
      { name: 'Vector embeddings', usedIn: ['document-intelligence', 'ibm-genai'] },
      { name: 'Semantic search', usedIn: ['document-intelligence'] },
      { name: 'NLP', usedIn: ['symptom-chatbot', 'twitter-nlp', 'zewail-city'] },
      { name: 'Transformers', usedIn: ['ibm-genai', 'deep-learning'] },
    ],
  },
  {
    name: 'Machine learning',
    skills: [
      { name: 'Scikit-learn', usedIn: ['disease-prediction', 'machine-learning-lab', 'prodigy-infotech'] },
      { name: 'TensorFlow', usedIn: ['machine-learning-lab', 'prodigy-infotech', 'zewail-city'] },
      { name: 'PyTorch', usedIn: ['machine-learning-lab', 'prodigy-infotech', 'zewail-city'] },
      { name: 'Computer vision', usedIn: ['machine-learning-lab', 'zewail-city'] },
      { name: 'Deep learning', usedIn: ['machine-learning-lab', 'deep-learning', 'ibm-ai'] },
      { name: 'Feature engineering', usedIn: ['disease-prediction', 'prodigy-infotech'] },
      { name: 'Hyperparameter tuning', usedIn: ['disease-prediction', 'prodigy-infotech'] },
      { name: 'Model evaluation', usedIn: ['disease-prediction', 'machine-learning-lab'] },
      { name: 'Pandas and NumPy', usedIn: ['disease-prediction', 'machine-learning-lab'] },
    ],
  },
  {
    name: 'Backend and data',
    skills: [
      { name: 'ASP.NET Core Web API', usedIn: ['document-intelligence', 'world-cup-api', 'user-api', 'aspnet-services', 'microsoft-backend'] },
      { name: 'Node.js and Express', usedIn: ['pacip'] },
      { name: 'PostgreSQL', usedIn: ['pacip'] },
      { name: 'Prisma', usedIn: ['pacip'] },
      { name: 'Entity Framework Core', usedIn: ['document-intelligence', 'world-cup-api', 'career-180'] },
      { name: 'SQL Server', usedIn: ['document-intelligence', 'world-cup-api', 'career-180'] },
      { name: 'JWT and Identity', usedIn: ['world-cup-api', 'document-intelligence'] },
      { name: 'Redis', usedIn: ['world-cup-api'] },
      { name: 'Swagger and OpenAPI', usedIn: ['career-180'] },
      { name: 'LINQ', usedIn: [] },
      { name: 'SignalR', usedIn: [] },
      { name: 'MongoDB', usedIn: [] },
    ],
  },
  {
    name: 'Mobile and web',
    skills: [
      { name: 'Flutter', usedIn: ['pacip'] },
      { name: 'Riverpod and go_router', usedIn: ['pacip'] },
      { name: 'React', usedIn: ['aou-frontend'] },
      { name: 'HTML, CSS and Bootstrap', usedIn: ['aou-frontend', 'disease-prediction', 'aou-diploma'] },
      { name: 'Angular', usedIn: [] },
      { name: 'Next.js', usedIn: [] },
    ],
  },
  {
    name: 'Languages',
    skills: [
      { name: 'Python', usedIn: ['disease-prediction', 'machine-learning-lab', 'arabic-reports', 'symptom-chatbot'] },
      { name: 'C#', usedIn: ['document-intelligence', 'pacip', 'world-cup-api', 'user-api'] },
      { name: 'Dart', usedIn: ['pacip'] },
      { name: 'JavaScript', usedIn: ['pacip', 'aou-frontend'] },
      { name: 'TypeScript', usedIn: [] },
      { name: 'SQL', usedIn: ['pacip', 'document-intelligence', 'arabic-reports'] },
    ],
  },
  {
    name: 'Engineering practice',
    skills: [
      { name: 'Unit and integration testing', usedIn: ['pacip', 'world-cup-api', 'iti'] },
      { name: 'GitHub Actions', usedIn: ['pacip'] },
      { name: 'Git', usedIn: ['pacip', 'google-git'] },
      { name: 'Appium', usedIn: ['pacip'] },
      { name: 'UiPath', usedIn: ['pacip'] },
      { name: 'Data structures and algorithms', usedIn: ['acm-ascis'] },
      { name: 'Design patterns and SOLID', usedIn: ['career-180'] },
      { name: 'Clean and Onion Architecture', usedIn: [] },
      { name: 'CQRS', usedIn: [] },
      { name: 'Docker', usedIn: [] },
      { name: 'Azure fundamentals', usedIn: [] },
      { name: 'Claude Code', usedIn: [] },
    ],
  },
];
