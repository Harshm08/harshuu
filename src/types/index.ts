export interface Skill {
  name: string;
  proficiency: number;
  tags?: string[];
}

export interface Project {
  title: string;
  tools: string;
  description: string;
  insight: string;
  tags: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period?: string;
  year?: string;
  location?: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  resume?: string;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
}
