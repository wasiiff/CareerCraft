// src/types/resume.ts

export interface Education {
  school?: string;
  degree?: string;
  startYear?: string;
  endYear?: string;
  description?: string;
}

export interface Experience {
  company?: string;
  role?: string; // changed from position
  startDate?: string;
  endDate?: string;
  description?: string; // changed from responsibilities[]
}

export interface Project {
  name?: string;
  url?: string; // changed from link
  description?: string; // changed from summary
}

export interface Resume {
  _id: string;
  owner: string;
  fullName: string;
  title?: string;
  email?: string;
  phone?: string;
  summary?: string;
  education: Education[];
  experience: Experience[];
  skills: string[];
  projects: Project[];
  certifications?: string[];
  languages?: string[];
  templateId?: string;
  createdAt: string;
  updatedAt: string;
}
