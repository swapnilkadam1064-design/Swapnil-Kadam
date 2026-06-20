export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  details?: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'design' | 'print' | 'branding';
  imageUrl: string;
  videoUrl?: string; // For preview
  description: string;
  client?: string;
  tags?: string[];
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  videoUrl: string; // Embed or clean placeholder with controls
  thumbnailUrl: string;
  duration?: string;
}

export interface ProgramTemplate {
  id: string;
  code: string;
  title: string;
  program: string;
  imageUrl: string;
  originalPrice: number;
  discountPrice: number;
  isFree?: boolean;
}

export interface BookingSubmission {
  name: string;
  phone: string;
  email: string;
  message: string;
  service: string;
}
