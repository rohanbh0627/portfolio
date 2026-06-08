export interface Project {
  id: string;
  title: string;
  category: string; // 'AI Commercials' | 'Music Videos' | 'Luxury Jewellery Ads' | 'Podcast Productions' | 'Brand Films' | 'Cinematic AI Shorts' | 'Product Advertisements' | 'Social Media Campaigns'
  image: string;
  videoUrl: string; // video playback or premium cinematic trailer
  description: string;
  story: string;
  tools: string[];
  behindTheScenes: string;
  results: string;
}

export interface SkillItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Name of Lucide icon
  glowColor: string; // Tailwinds color hex/class
}

export interface ProcessStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'AI Model' | 'Editing Tool';
  icon: string; // SVG path or initials/Lucide
  bgGradient: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string; // Lucide icon name
}
