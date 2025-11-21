import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Star, MapPin, Instagram, Mail, Send } from 'lucide-react';
import { COURSES, TESTIMONIALS, SOCIAL_LINKS } from '../constants';
import AiTutor from './AiTutor';
import { AppSection } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// --- HERO SECTION ---
export const Hero: React.FC = () => (
  <section id={AppSection.Home} className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-10"></div>
    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-3xl">
        <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-100 uppercase bg-blue-800 bg-opacity-50 rounded-full">
          Rural Education Revolution
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Bridging the Gap to <span className="text-yellow-300">Global Education</span>
        </h1>
        <p className="text-lg md:text-xl mb-8 text-blue-100 leading-relaxed max-w-2xl">
          Empowering students in Uzbekistan with AI-driven learning, world-class language prep, and a hybrid model that fits your life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href={`#${AppSection.Courses}`} className="px-8 py-4 bg-white text-blue-700 rounded-full font-bold hover:bg-blue-50 transition-colors shadow-lg flex items-center justify-center">
            Explore Courses
          </a>
          <a href={`#${AppSection.AiDemo}`} className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold hover:bg-white hover:text-blue-700 transition-all flex items-center justify-center group">
            Try Fast AI <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

// --- COURSES SECTION ---
export const Courses: React.FC = () => (
  <section id={AppSection.Courses} className="py-20 bg-gray-50">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Programs</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive preparation for local and international success, powered by modern technology.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {COURSES.map(course => (
          <div key={course.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col h-full">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-6">
              <span className="text-2xl font-bold">{course.title[0]}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">{course.title}</h3>
            <p className="text-gray-600 mb-6 flex-1">{course.description}</p>
            <div className="flex flex-wrap gap-2">
              {course.tags.map(tag => (
                <span key={tag} className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- HOW IT WORKS / AI DEMO ---
export const HowItWorks: React.FC = () => {
    const data = [
        { name: 'Week 1', score: 45 },
        { name: 'Week 2', score: 55 },
        { name: 'Week 3', score: 62 },
        { name: 'Week 4', score: 78 },
        { name: 'Week 5', score: 85 },
    ];

    return (
        <section id={AppSection.AiDemo} className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Left Content */}
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Experience the Future of Learning
                        </h2>
                        <p className="text-gray-600 mb-8 text-lg">
                            EduBridge isn't just a classroom. It's an AI-powered ecosystem. Our unique hybrid approach combines expert human mentorship with 24/7 AI support.
                        </p>
                        
                        <div className="space-y-6 mb-8">
                            {[
                                { title: 'Fast AI', desc: 'Instant answers to any question about math, science, or history.' },
                                { title: 'Study Buddy', desc: 'Visual 3D explanations of complex topics like Photosynthesis or Geometry.' },
                                { title: 'Mnemonics', desc: 'Creative visual stories to help you memorize foreign vocabulary.' }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start">
                                    <CheckCircle className="text-green-500 mt-1 mr-4 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-gray-900">{item.title}</h4>
                                        <p className="text-sm text-gray-500">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Mini Progress Chart */}
                        <div className="h-48 bg-gray-50 rounded-xl p-4 border">
                            <p className="text-xs font-bold text-gray-400 mb-2 uppercase">Typical Student Progress</p>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" hide />
                                    <YAxis hide />
                                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px' }} />
                                    <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Right Content: AI Interactive Module */}
                    <div className="lg:w-1/2">
                        <div className="bg-blue-600 p-1 rounded-3xl shadow-2xl transform rotate-1 lg:rotate-2 hover:rotate-0 transition-transform duration-500">
                             <AiTutor />
                        </div>
                        <p className="text-center text-sm text-gray-400 mt-4">
                            *Try the Study Buddy to see 3D explanations!
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- TESTIMONIALS ---
export const Testimonials: React.FC = () => (
    <section className="py-20 bg-indigo-50">
        <div className="container mx-auto px-6">
            <h2 className="text-center text-3xl font-bold mb-12 text-gray-800">Success Stories</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {TESTIMONIALS.map(t => (
                    <div key={t.id} className="bg-white p-8 rounded-2xl shadow-md">
                        <div className="flex items-center mb-4">
                            <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                            <div>
                                <h4 className="font-bold text-gray-900">{t.name}</h4>
                                <span className="text-xs text-indigo-600 font-semibold">{t.role}</span>
                            </div>
                        </div>
                        <div className="flex text-yellow-400 mb-3">
                            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                        </div>
                        <p className="text-gray-600 italic">"{t.quote}"</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// --- ABOUT US ---
export const AboutUs: React.FC = () => (
    <section id={AppSection.About} className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center max-w-4xl">
            <h2 className="text-3xl font-bold mb-6">About EduBridge</h2>
            <p className="text-lg text-gray-600 mb-8">
                Founded in the heart of Uzbekistan, our mission is to democratize access to elite education. 
                We believe that geography should not limit potential. By combining the warmth of local community centers 
                with the power of Silicon Valley AI, we bridge the gap for rural students.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                 {[
                     { num: '500+', label: 'Students Enrolled' },
                     { num: '95%', label: 'University Acceptance' },
                     { num: '5', label: 'Languages Taught' },
                     { num: '24/7', label: 'AI Support' },
                 ].map((stat, i) => (
                     <div key={i} className="p-4 border rounded-xl bg-gray-50">
                         <div className="text-2xl font-bold text-blue-600">{stat.num}</div>
                         <div className="text-sm text-gray-500">{stat.label}</div>
                     </div>
                 ))}
            </div>
        </div>
    </section>
);

// --- CONTACT / FOOTER ---
export const ContactFooter: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    return (
        <footer id={AppSection.Contact} className="bg-gray-900 text-white pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
                    {/* Contact Info */}
                    <div className="md:w-1/3">
                        <h3 className="text-2xl font-bold mb-6 flex items-center">
                            <span className="text-blue-500 mr-2">Edu</span>Bridge
                        </h3>
                        <p className="text-gray-400 mb-6">
                            Ready to start your journey? Visit us or get in touch online.
                        </p>
                        <div className="space-y-4">
                            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="flex items-center text-gray-300 hover:text-white transition-colors">
                                <Instagram className="mr-3" size={20} /> @edubridge_ai
                            </a>
                            <a href={SOCIAL_LINKS.telegram} target="_blank" rel="noreferrer" className="flex items-center text-gray-300 hover:text-white transition-colors">
                                <Send className="mr-3" size={20} /> t.me/edubridge_ai
                            </a>
                            <a href={`mailto:${SOCIAL_LINKS.email}`} className="flex items-center text-gray-300 hover:text-white transition-colors">
                                <Mail className="mr-3" size={20} /> {SOCIAL_LINKS.email}
                            </a>
                            <div className="flex items-center text-gray-300">
                                <MapPin className="mr-3" size={20} /> Rural Hub, Uzbekistan
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="md:w-1/2 bg-gray-800 p-8 rounded-2xl border border-gray-700 min-h-[300px] flex flex-col justify-center">
                        <h4 className="text-xl font-bold mb-4">Enroll Now / Request Pricing</h4>
                        {isSubmitted ? (
                            <div className="flex flex-col items-center justify-center text-center py-8 animate-fade-in">
                                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-green-500/20">
                                    <CheckCircle className="text-white" size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Received!</h3>
                                <p className="text-gray-300 text-lg">We will contact you shortly.</p>
                            </div>
                        ) : (
                            <form className="space-y-4" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-2 gap-4">
                                    <input required type="text" placeholder="First Name" className="bg-gray-700 border-none rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
                                    <input required type="text" placeholder="Last Name" className="bg-gray-700 border-none rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                                <input required type="email" placeholder="Email Address" className="w-full bg-gray-700 border-none rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
                                <select className="w-full bg-gray-700 border-none rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none appearance-none">
                                    <option value="">Select Course Interest</option>
                                    <option value="ielts">IELTS / SAT</option>
                                    <option value="lang">Foreign Languages</option>
                                    <option value="stem">STEM / National Exams</option>
                                </select>
                                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors">
                                    Send Inquiry
                                </button>
                            </form>
                        )}
                    </div>
                </div>
                
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} EduBridge Learning Center. All rights reserved.
                </div>
            </div>
        </footer>
    );
};