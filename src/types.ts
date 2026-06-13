export type ThemeName =
  | "light-professional"
  | "dark-professional"
  | "corporate-blue"
  | "emerald-green"
  | "purple-professional"
  | "executive-grey";

export type TemplateName = "classic" | "modern" | "minimal" | "executive" | "creative" | "compact" | "professional" | "bold" | "elegant" | "tech";

export interface PersonalInfo {
  fullName: string; title: string; email: string; phone: string;
  location: string; website: string; linkedin: string; github: string;
  photo: string; summary: string;
}

export interface Experience {
  id: string; company: string; role: string; location: string;
  startDate: string; endDate: string; current: boolean; bullets: string[];
}

export interface Education {
  id: string; school: string; degree: string; field: string;
  gpa: string; startDate: string; endDate: string;
}

export interface Project {
  id: string; name: string; url: string; description: string; technologies: string;
}

export interface Certification {
  id: string; name: string; issuer: string; date: string; url: string;
}

export interface Language {
  id: string; name: string; proficiency: "Native" | "Fluent" | "Advanced" | "Intermediate" | "Basic";
}

export interface Skill {
  id: string; name: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
}

export interface SavedResume {
  id: string;
  name: string;
  data: ResumeData;
  template: TemplateName;
  theme: ThemeName;
  updatedAt: number;
  atsScore: number;
}

export interface ATSScores {
  contact: number;
  summary: number;
  experience: number;
  education: number;
  skills: number;
  projects: number;
  certifications: number;
  linkedin: number;
  github: number;
  total: number;
}
