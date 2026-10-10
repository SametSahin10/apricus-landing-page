export interface AppStoreReview {
  id: string;
  author: string;
  title: string;
  content: string;
  rating: number;
  platform: 'App Store' | 'Google Play';
  badge?: string;
}
