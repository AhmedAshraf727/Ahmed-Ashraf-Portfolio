import type { Certificate } from './types.ts';

const c = (id: string) => `https://coursera.org/share/${id}`;
const d = (id: string) => `https://drive.google.com/file/d/${id}/view`;

/** Newest first. */
export const certificates: Certificate[] = [
  { id: 'aspnet-services', title: 'Building Services with ASP.NET Web API', issuer: 'Board Infinity', date: '2026-07', main: true, href: c('35250434a3642e05d51c368c803f8e90') },
  { id: 'microsoft-backend', title: 'Back-End Developer Professional Certificate', issuer: 'Microsoft', date: '2026-06', main: true, href: c('4651968dd398fa2bd4ada5a703a89c35') },
  { id: 'ibm-ai', title: 'AI Engineering Specialization', issuer: 'IBM', date: '2025-04', main: true, href: c('e2d9fd41681f9d280a8ea47c69a7048a') },
  { id: 'ibm-genai', title: 'Generative AI Engineering', issuer: 'IBM', date: '2025-02', main: true, href: c('3af5525bf6d44a35451608d16ea50700') },
  { id: 'deep-learning', title: 'Deep Learning Specialization', issuer: 'DeepLearning.AI', date: '2024-11', main: true, href: c('b8bdc134dc0827b2ec64479ee0dc50bb') },
  { id: 'google-git', title: 'Introduction to Git and GitHub', issuer: 'Google', date: '2026', href: c('4aaabc06245089b09126c255faf0d6ca') },
  { id: 'google-genai', title: 'Generative AI Learning', issuer: 'Google Cloud', date: '2025', href: c('cf489b46990a0cb5543c76f263a58a5f') },
  { id: 'twitter-nlp', title: 'NLP: Twitter Sentiment Analysis', issuer: 'Coursera Project Network', date: '2025', href: c('cba452a654c24a68e72c5d1e56e2c6f4') },
  { id: 'dl-ai', title: 'AI', issuer: 'DeepLearning.AI', date: '2024', href: c('84253312d6e872dd2cc0a4957ef44240') },
  { id: 'iti-qa', title: 'Software Testing and QA', issuer: 'Information Technology Institute', date: '2023', href: d('17lIwbPTnShGNOyubzupcauF4TEWebjcG') },
  { id: 'aou-top', title: 'Front-End Top Achiever', issuer: 'Arab Open University', date: '2022', href: d('1faCY3q67sv1U5tnzXBtJA5WHFd_t3ZI1') },
  { id: 'aou-diploma', title: 'Front-End Web Developer Diploma', issuer: 'Arab Open University', date: '2022', href: d('1Q9FO22lEUCFGQ4LbGyWjP28aC9N6kEX8') },
];
