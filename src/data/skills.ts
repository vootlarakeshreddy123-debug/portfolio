import { FaJava } from 'react-icons/fa6';
import {
  SiExpress, SiFastapi, SiFirebase, SiGit, SiGithub, SiGooglegemini, SiHtml5, SiJavascript,
  SiLeaflet, SiMysql, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiSupabase, SiTailwindcss, SiTypescript, SiVite,
} from 'react-icons/si';
import type { SkillGroup } from '../types';

/** The first two groups come from the résumé. The rest appear in the code of the public repositories. */
export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages and data',
    note: 'From my résumé',
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'Java (basic)', icon: FaJava },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'MySQL', icon: SiMysql },
    ],
  },
  {
    title: 'Foundations',
    note: 'From my résumé',
    skills: [
      { name: 'Artificial intelligence' },
      { name: 'Machine learning' },
      { name: 'Data structures' },
      { name: 'Problem solving' },
    ],
  },
  {
    title: 'Interfaces',
    note: 'Used in my project repositories',
    skills: [
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'React', icon: SiReact },
      { name: 'Vite', icon: SiVite },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Leaflet', icon: SiLeaflet },
    ],
  },
  {
    title: 'Services and tools',
    note: 'Used in my project repositories',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'Playwright' },
      { name: 'Gemini API', icon: SiGooglegemini },
      { name: 'Firebase', icon: SiFirebase },
      { name: 'Supabase', icon: SiSupabase },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
    ],
  },
];
