export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  specs: {
    paper: string;
    cover: string;
    sizes: string;
    delivery: string;
  };
  image: string;
  badge?: string;
  popular?: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Wedding' | 'Pre-Wedding' | 'Family' | 'Fashion' | 'Travel' | 'Custom Albums';
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
  details: {
    albumType: string;
    size: string;
    paperType: string;
    coverFinish: string;
    pageCount: string;
    location: string;
  };
  description: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  city: string;
  rating: number;
  date: string;
  quote: string;
  verified: boolean;
  projectType: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  shortDesc: string;
  details: string;
  timeframe: string;
  iconName: string;
}

export interface AlbumConfig {
  size: string;
  paper: string;
  cover: string;
  box: string;
  pages: number;
}
