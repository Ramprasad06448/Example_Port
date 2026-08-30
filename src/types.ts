/**
 * Types and interfaces for Ramprasad M N's Portfolio
 */

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export type SkillLevel = 'Developing' | 'Familiar' | 'Learning' | 'Beginner';

export type SkillCategory = 'Programming' | 'Data & Development' | 'Data Science' | 'Computer Vision';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  iconName: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  score: string;
  scoreLabel: string;
  currentStatus?: string;
  field?: string;
  period?: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  hardware?: string[];
  githubUrl: string;
  demoUrl?: string;
  keyPoints: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  location: string;
  languages: string[];
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}
