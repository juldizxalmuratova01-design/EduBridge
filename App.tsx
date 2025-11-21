import React, { useState, useEffect } from 'react';
import { Hero, Courses, HowItWorks, AboutUs, Testimonials, ContactFooter } from './components/LandingSections';
import { AppSection } from './types';
import { Menu, X, GraduationCap, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: `#${AppSection.Home}` },
    { label: 'Courses', href: `#${AppSection.Courses}` },
    { label: 'AI Demo', href: `#${AppSection.AiDemo}` },
    { label: 'About', href: `#${AppSection.About}` },
    { label: 'Contact', href: `#${AppSection.Contact}` },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
             <a href="#" className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-blue-600' : 'text-white'}`}>
              EduBridge
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <a 
                key={link.label} 
                href={link.href} 
                className={`font-medium hover:opacity-75 transition-opacity ${isScrolled ? 'text-gray-700' : 'text-white'}`}
              >
                {link.label}
              </a>
            ))}
            
            {/* Creative Logo on the right side */}
            <div className={`relative flex items-center justify-center w-20 h-20 rounded-2xl border-4 shadow-xl transition-all duration-300 group hover:scale-105 ${isScrolled ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white/15 backdrop-blur-md border-white text-white'}`}>
               <GraduationCap size={44} strokeWidth={1.5} className="transition-transform duration-300 group-hover:-translate-y-1" />
               <div className="absolute top-2 right-2">
                 <Sparkles size={18} className="text-yellow-300 animate-pulse" fill="currentColor" />
               </div>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden focus:outline-none" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-gray-800' : 'text-white'} />
            ) : (
              <Menu className={isScrolled ? 'text-gray-800' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg border-t">
            <div className="flex flex-col p-6 space-y-4">
               {navLinks.map(link => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  className="text-gray-800 font-medium block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <Courses />
        <HowItWorks />
        <AboutUs />
        <Testimonials />
      </main>

      <ContactFooter />
    </div>
  );
};

export default App;