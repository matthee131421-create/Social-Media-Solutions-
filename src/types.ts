export interface Platform {
  id: string;
  name: string;
  color: string;
  brandColor: string;
  bgGradient: string;
  iconName: string;
  logoSvg: string; // custom detailed logo path/SVG contents
  description: string;
  capabilities: string[];
  mockupTitle: string;
  mockupBubble: string;
}

export interface ServicePlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  recommended?: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl: string;
  platform: string;
}
