export type ProjectCategory = 'all' | 'healthcare' | 'government' | 'education' | 'other';

export interface Project {
  id: string;
  title: string;
  client: string;
  period: string;
  image: string;
  category?: 'healthcare' | 'government' | 'education' | 'other';
  domainTag?: string;
  description?: string;
  fullDetail?: string;
  technologies?: string[];
  challenge?: string;
  solution?: string;
  impact?: string;
  role?: string;
  year?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}
