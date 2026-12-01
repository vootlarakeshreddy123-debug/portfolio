import type { Project, Repo } from '../types';
import { profile } from './profile';

import resumeLg from '../assets/images/projects/ai-resume-analyzer-1600.webp';
import resumeSm from '../assets/images/projects/ai-resume-analyzer-800.webp';
import expenseLg from '../assets/images/projects/expense-1600.webp';
import expenseSm from '../assets/images/projects/expense-800.webp';
import houseLg from '../assets/images/projects/house-price-1600.webp';
import houseSm from '../assets/images/projects/house-price-800.webp';
import rxLg from '../assets/images/projects/prescription-1600.webp';
import rxSm from '../assets/images/projects/prescription-800.webp';
import studentLg from '../assets/images/projects/student-1600.webp';
import studentSm from '../assets/images/projects/student-800.webp';
import weatherLg from '../assets/images/projects/weather-1600.webp';
import weatherSm from '../assets/images/projects/weather-800.webp';

const repo = (name: string) => `${profile.github}/${name}`;

/*
 * Descriptions follow the source code in each repository (checked November 2026), except
 * the IPL auction entry, which uses the owner's own description: that repository was not
 * publicly readable on 1 December 2026.
 */
export const projects: Project[] = [
  {
    id: 'ipl-auction',
    name: 'IPL Auction Mega Auction Platform',
    kind: 'Full-Stack Web Application',
    description:
      'A full-stack IPL Mega Auction platform that allows administrators to create independent auctions, invite participants, manage franchise teams, and conduct live player bidding sessions. Features include real-time bidding, auction timers, team purse management, squad constraints, participant management, and live auction synchronization.',
    details: [],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Supabase Authentication', 'Supabase Realtime'],
    repoUrl: repo('ipl-auction'),
    spotlight: {
      badge: 'Full-Stack',
      features: [
        'Real-time player bidding',
        'Independent auction rooms',
        'Admin and participant roles',
        'Invite-code-based participation',
        'Live auction synchronization',
        'Team purse and squad management',
        'IPL player database integration',
      ],
    },
  },
  {
    id: 'prescription',
    name: 'Medical Prescription Simplifier',
    kind: 'AI and OCR',
    description:
      'Reads a photo of a prescription and lays out medicines, dosage, timing and duration in plain language. Unclear details are flagged for the user to verify.',
    details: [
      'Image processing with Sharp, then extraction with Google Cloud Vision and the Gemini API',
      'Review and edit step, medicine interaction check and prescription history',
      'Explanations in English and several Indian languages',
    ],
    technologies: ['React', 'TypeScript', 'Express', 'Gemini API', 'Cloud Vision', 'Sharp'],
    repoUrl: repo('Medical-Prescription-Simplifier'),
    image: { small: rxSm, large: rxLg, width: 1600, height: 714, alt: 'Home screen of the Medical Prescription Simplifier with buttons to simplify a prescription or try a demo' },
  },
  {
    id: 'browser-automation',
    name: 'NEXA Browser Automation',
    kind: 'AI agent',
    description:
      'Turns a plain-English request into actions in a real Chrome tab, checks each outcome against the page and asks before anything is sent, bought or deleted.',
    details: [
      'Python and FastAPI backend driving Chrome through Playwright',
      'Several AI providers behind one interface, with fallback when one is unavailable',
      'React interface with live progress, confirmation prompts and history',
    ],
    technologies: ['Python', 'FastAPI', 'Playwright', 'Pydantic', 'React', 'TypeScript'],
    repoUrl: repo('BROWSER-AUTOMATION'),
    pipeline: ['Understand', 'Observe', 'Decide', 'Validate', 'Execute', 'Verify', 'Recover'],
  },
  {
    id: 'resume',
    name: 'AI Resume Analyzer',
    kind: 'AI web application',
    description:
      'A resume builder that scores a draft against a job description and suggests fixes, missing keywords and clearer wording.',
    details: [
      'Gemini powered analysis, grammar help and skill suggestions',
      'Four resume templates with PDF export',
    ],
    technologies: ['React', 'TypeScript', 'Express', 'Gemini API', 'Firebase', 'jsPDF'],
    repoUrl: repo('AI-Resume-Analyzer'),
    image: { small: resumeSm, large: resumeLg, width: 1600, height: 723, alt: 'Landing screen of the AI resume builder' },
  },
  {
    id: 'house-price',
    name: 'House Price Prediction',
    kind: 'Web application',
    description:
      'Estimates a property price in rupees from city, locality, area, rooms and amenities, using a pricing formula written in TypeScript.',
    details: [
      'Map based location search, comparison view and EMI calculator',
      'Express API with account sign in and prediction history',
    ],
    technologies: ['React', 'TypeScript', 'Express', 'Google Maps', 'Recharts'],
    repoUrl: repo('House-Price-Prediction'),
    image: { small: houseSm, large: houseLg, width: 1600, height: 653, alt: 'Dashboard of the house price estimation application' },
  },
  {
    id: 'weather',
    name: 'Weather Forecast',
    kind: 'Web application',
    description:
      'Current conditions, hourly and daily forecasts and air quality for a searched city or your own location.',
    details: [
      'Weather, geocoding and air quality data from Open-Meteo',
      'Map view, charts, favourites and recent searches',
    ],
    technologies: ['React', 'TypeScript', 'Open-Meteo', 'Leaflet', 'Recharts'],
    repoUrl: repo('Weather-Forecast'),
    image: { small: weatherSm, large: weatherLg, width: 1600, height: 724, alt: 'Weather Forecast showing current conditions for Quthbullapur' },
  },
  {
    id: 'expense',
    name: 'Expense Tracker',
    kind: 'Web application',
    description:
      'Records income and expenses, organises them by category and summarises where the money goes.',
    details: [
      'Add, edit and delete transactions, with data kept in the browser',
      'Charts, multiple currencies and CSV export',
    ],
    technologies: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS'],
    repoUrl: repo('Expense-Tracker'),
    image: { small: expenseSm, large: expenseLg, width: 1600, height: 708, alt: 'Expense Tracker dashboard with balance, income and expense summaries' },
  },
  {
    id: 'student',
    name: 'Student Database Management System',
    kind: 'Records management',
    description:
      'A student records interface for registration, search, attendance and results, with data stored in the browser.',
    details: [
      'Create, view, update and delete student records',
      'Attendance, marks, reports and CSV export',
    ],
    technologies: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS'],
    repoUrl: repo('Student-Database-Management-system'),
    image: { small: studentSm, large: studentLg, width: 1600, height: 724, alt: 'Dashboard of the student records system' },
  },
];

/** Used when the GitHub API cannot be reached. */
export const fallbackRepos: Repo[] = [
  ...projects.map((p) => ({ name: p.repoUrl.split('/').pop()!, url: p.repoUrl, summary: p.kind })),
  { name: 'portfolio', url: repo('portfolio'), summary: 'Source code of this website' },
];
