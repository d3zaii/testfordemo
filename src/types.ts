export type PageRoute = 'home' | 'about' | 'projects' | 'services' | 'contact';

export type ProjectCategory = 'All' | 'Residential' | 'Interiors' | 'Cultural' | 'Hospitality';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  year: string;
  areaSqm: string;
  scope: string;
  imageUrl: string;
  imageAlt: string;
  aspectClass?: string;
  summary: string;
  narrative: string;
  materials: string[];
  clientQuote?: {
    quote: string;
    attribution: string;
  };
  featured?: boolean;
}

export interface ServiceDiscipline {
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
}

export interface ScopeProfile {
  id: 'villa' | 'penthouse' | 'hospitality';
  label: string;
  typicalArea: string;
  duration: string;
  stages: string;
  summary: string;
  keyDeliverables: string[];
}

export interface TeamPrincipal {
  name: string;
  role: string;
  credentials: string;
  tenure: string;
  bio: string;
  initials: string;
}

export interface MaterialStudy {
  name: string;
  origin: string;
  finish: string;
  application: string;
  swatchTone: string;
}
