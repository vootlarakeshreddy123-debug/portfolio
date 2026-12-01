import type { IconType } from 'react-icons';

export interface NavItem {
  id: string;
  label: string;
}

export interface Skill {
  name: string;
  icon?: IconType;
}

export interface SkillGroup {
  title: string;
  note: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  name: string;
  kind: string;
  description: string;
  details: string[];
  technologies: string[];
  repoUrl: string;
  /** Add a URL here only after you have opened it and confirmed that it works. */
  liveUrl?: string;
  image?: { small: string; large: string; width: number; height: number; alt: string };
  /** Shown in place of a screenshot for projects that have none. */
  pipeline?: string[];
  /** Presented as the large lead card. Its features are listed in full. */
  spotlight?: { badge: string; features: string[] };
}

export interface Repo {
  name: string;
  url: string;
  summary: string;
  language?: string;
  updated?: string;
}
