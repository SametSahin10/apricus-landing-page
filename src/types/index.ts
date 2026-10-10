export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface PortfolioItem {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  metric?: string;
  type: 'product' | 'collaboration';
  partner?: string;
}

export interface OpenSourceProject {
  id: string;
  name: string;
  description: string;
  stars: string;
  repoUrl: string;
  pubUrl?: string;
}

export * from './product';
export * from './review';
