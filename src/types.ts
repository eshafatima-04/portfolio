export interface Project {
  id: string;
  title: string;
  role: string;
  category: 'Mobile' | 'Web' | 'Dashboard';
  description: string;
  imageUrl: string;
  responsibilities: string[];
  outcome: string[];
  challenge: string;
  process: {
    step: string;
    details: string;
  }[];
  results: string;
  duration: string;
  client?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  iconName: string;
  explanation: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}
