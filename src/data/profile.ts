import type { NavItem } from '../types';

const githubUser = 'vootlarakeshreddy123-debug';

export const profile = {
  name: 'Vootla Rakesh Reddy',
  firstName: 'Vootla',
  displayName: 'Rakesh',
  lastName: 'Reddy',
  tagline: 'Building thoughtful software and intelligent solutions for real-world problems.',
  summary:
    'Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, with interests in software development, Python, AI and practical applications.',
  degree: 'B.Tech, Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
  college: "St. Martin's Engineering College",
  period: '2025–2029',
  location: 'Hyderabad, Telangana, India',
  availability: 'Open to internship opportunities',
  email: 'vootlarakeshreddy123@gmail.com',
  phone: '+91 9010635950',
  githubUser,
  github: `https://github.com/${githubUser}`,
  linkedin: 'https://www.linkedin.com/in/vootla-rakesh-reddy-249aa63b8/',
  facebook: 'https://www.facebook.com/share/1DLsyAhawZ/',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  resumeFileName: 'Vootla_Rakesh_Reddy_Resume.pdf',
} as const;

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const interests = [
  'Software development',
  'Python',
  'Artificial intelligence',
  'Machine learning',
  'Web applications',
  'Databases',
];

export const principles = [
  {
    title: 'Start with the problem',
    text: 'I like projects with an everyday use: reading a prescription, checking a resume, tracking spending.',
  },
  {
    title: 'Check the result',
    text: 'Software should show when it is unsure. My browser agent verifies outcomes against the page, and my prescription tool flags unclear details for review.',
  },
  {
    title: 'Keep the work open',
    text: 'My projects live in public repositories, so the code can be read alongside the description.',
  },
];

export const heroHighlights = [
  { title: 'B.Tech CSE (AI & ML)', lines: ["St. Martin's Engineering College", '2025–2029'] },
  { title: 'Passionate Developer', lines: ['Building real-world projects with modern technologies.'] },
  { title: 'Problem Solver', lines: ['Turning ideas into intelligent and impactful solutions.'] },
];
