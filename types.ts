export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: any;
}

export enum AppSection {
  Home = 'home',
  Courses = 'courses',
  AiDemo = 'aidemo',
  About = 'about',
  Pricing = 'pricing',
  Contact = 'contact',
}

// Needed for Veo key selection
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    webkitAudioContext: typeof AudioContext;
  }
}