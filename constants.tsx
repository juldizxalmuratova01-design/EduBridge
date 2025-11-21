import React from 'react';
import { BookOpen, Globe, Calculator, Brain, Award, MonitorPlay, Users, Rocket } from 'lucide-react';
import { Course, Testimonial } from './types';

export const COURSES: Course[] = [
  {
    id: 'ielts-sat',
    title: 'IELTS & SAT Prep',
    description: 'Master international exams with our AI-assisted curriculum designed to boost scores effectively.',
    icon: 'global',
    tags: ['English', 'University Prep', 'High Score']
  },
  {
    id: 'languages',
    title: 'Foreign Languages',
    description: 'Learn English, Korean, Turkish, Russian, and German from native speakers and AI tutors.',
    icon: 'language',
    tags: ['Multi-lingual', 'Conversation', 'Grammar']
  },
  {
    id: 'stem',
    title: 'National Exams (STEM)',
    description: 'Comprehensive preparation for Math, Physics, and Chemistry national entrance exams.',
    icon: 'science',
    tags: ['Math', 'Physics', 'Chemistry']
  },
  {
    id: 'hybrid',
    title: 'Hybrid Learning',
    description: 'Flexible schedules combining in-person classes in Uzbekistan with online AI mentorship.',
    icon: 'hybrid',
    tags: ['Flexible', 'Remote', 'In-Person']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Azizbek R.',
    role: 'Student, Age 17',
    quote: 'The AI tutor helped me practice IELTS speaking at 2 AM! I got an 8.0 thanks to EduBridge.',
    image: 'https://picsum.photos/100/100?random=1'
  },
  {
    id: '2',
    name: 'Malika T.',
    role: 'Parent',
    quote: 'Living in a rural area, we never had access to such high-quality education before. Highly recommended.',
    image: 'https://picsum.photos/100/100?random=2'
  },
  {
    id: '3',
    name: 'Jahongir S.',
    role: 'University Student',
    quote: 'The hybrid model allowed me to work on my family farm and still prepare for my SATs.',
    image: 'https://picsum.photos/100/100?random=3'
  }
];

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/edubridge_ai?utm_source=qr&igsh=NGFtOXNzd3htMGZi',
  telegram: 'https://t.me/edubridge_ai',
  email: 'edubridge@gmail.com'
};
