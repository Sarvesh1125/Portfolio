export type ProjectCategory = 'ai-fullstack' | 'cloud-web' | 'platform';
export type SkillCategory = 'frontend' | 'mobile' | 'backend' | 'ai' | 'databases' | 'cloud' | 'tools';
export type ProjectDemoType = 'geneguard' | 'supplyguard' | 'edtech';

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  categoryLabel: string;
  badge: string;
  badgeClass?: string;
  bannerIcon: string;
  bannerClass: string;
  tags: string[];
  description: string;
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
  demoType?: ProjectDemoType;
  overview: string;
  architecture: string;
  features: string[];
  metrics?: { label: string; value: string }[];
}

export interface Skill {
  name: string;
  category: SkillCategory;
  categoryLabel: string;
  iconClass: string;
  iconColor: string;
  proficiency: number;
  level: 'Advanced' | 'Proficient' | 'Core';
  description: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  institution: string;
  description: string;
  tags: string[];
  icon: string;
  side: 'left' | 'right';
  badge?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  icon: string;
  credentialUrl?: string;
  skills: string[];
}

export interface StatItem {
  icon: string;
  target: number;
  plus: string;
  label: string;
  delay: string;
}

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

export interface TerminalEntry {
  command: string;
  output: string[];
  isError?: boolean;
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  topics?: string[];
}

export interface ContactSubmission {
  name: string;
  email: string;
  inquiryType: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ContactResponse {
  ok: boolean;
  provider: string;
  message: string;
  needsActivationHint?: boolean;
  canDirectFormSubmit?: boolean;
}

export interface SentInquiryRecord {
  id: string;
  name: string;
  subject: string;
  inquiryType: string;
  timestamp: string;
  provider: string;
}
