export type ExperienceType = 'kerja' | 'pendidikan';

export interface Profile {
  id: string;
  full_name: string;
  job_title: string;
  tagline: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  avatar_url: string;
  cv_url: string;
  github_url: string;
  linkedin_url: string;
  instagram_url: string;
  updated_at?: string;
}

export interface Skill {
  id: string;
  category: string;
  name: string;
  level: number;
  sort_order: number;
}

export interface Experience {
  id: string;
  type: ExperienceType;
  title: string;
  organization: string;
  start_date: string;
  end_date: string;
  description: string;
  sort_order: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  tags: string[];
  demo_url: string;
  repo_url: string;
  sort_order: number;
  is_featured: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface PortfolioData {
  profile: Profile;
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
}
