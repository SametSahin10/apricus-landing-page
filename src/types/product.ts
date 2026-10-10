export interface ProductFeature {
  id: string;
  title: string;
  description: string;
  badge?: string;
}

export interface ProductDetail {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  badge: string;
  iconPath: string;
  primaryScreenshotPath: string;
  previewScreenshots: string[];
  techStack: string[];
  highlights: string[];
  features: ProductFeature[];
  appStoreUrl?: string;
  playStoreUrl?: string;
}
