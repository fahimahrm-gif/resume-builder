export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface ResumeData {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  skills: string;
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  /** Base64 data URL for the profile photo */
  profilePhoto?: string;
}

export type ResumeTemplate = "modern" | "classic";

export interface User {
  name: string;
  email: string;
  password: string;
}
