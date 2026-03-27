import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Clock, Calendar } from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Services from './components/Services';
import Appointment from './components/Appointment';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

const WHATSAPP_NUMBER = "919476728368";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  if (showAdminDashboard && isAdminLoggedIn) {
    return (
      <AdminDashboard 
        onClose={() => setShowAdminDashboard(false)} 
        onLogout={() => {
          setIsAdminLoggedIn(false);
          setShowAdminDashboard(false);
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-teal-200 selection:text-teal-900">
      {/* Top Bar */}
      <div className="hidden md:block bg-teal-900 text-teal-50 py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center max-w-7xl">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-teal-300" />
              <span>Emergency: 9476728368, 6000919025</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-teal-300" />
              <span>Lokpriya Gopinath Bordoloi Avenue, Dibrugarh</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Clock className="w-4 h-4 text-teal-300" />
            <span>24/7 Emergency Services</span>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-slate-200 py-3" : "bg-white py-4"
      )}>
        <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm">
              JJ
            </div>
            <div>
              <h1 className="text-xl font-heading font-bold text-slate-900 leading-tight">JJM Hospital</h1>
              <p className="text-xs text-teal-600 font-medium tracking-wide uppercase">Dibrugarh</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Home', 'About', 'Services', 'Blog', 'Testimonials', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => {
                if (isAdminLoggedIn) {
                  setShowAdminDashboard(true);
                } else {
                  setShowAdminLogin(true);
                }
              }}
              className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors"
            >
              {isAdminLoggedIn ? 'Admin Dashboard' : 'Admin Login'}
            </button>
            <button 
              onClick={() => scrollToSection('appointment')}
              className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm hover:shadow-md active:scale-95"
            >
              Book Appointment
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600 hover:text-teal-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[72px] left-0 w-full bg-white border-b border-slate-200 shadow-lg z-40 overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-4">
              {['Home', 'About', 'Services', 'Blog', 'Testimonials', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-base font-medium text-slate-700 py-2 border-b border-slate-100"
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (isAdminLoggedIn) {
                    setShowAdminDashboard(true);
                  } else {
                    setShowAdminLogin(true);
                  }
                }}
                className="text-left text-base font-medium text-slate-700 py-2 border-b border-slate-100"
              >
                {isAdminLoggedIn ? 'Admin Dashboard' : 'Admin Login'}
              </button>
              <button 
                onClick={() => scrollToSection('appointment')}
                className="bg-teal-600 text-white px-4 py-3 rounded-lg text-center font-medium mt-4"
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Hero scrollToSection={scrollToSection} />
        <TrustBar />
        <About />
        <Services scrollToSection={scrollToSection} />
        <Appointment />
        <Blog />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <AdminLogin 
        isOpen={showAdminLogin} 
        onClose={() => setShowAdminLogin(false)} 
        onLoginSuccess={() => {
          setShowAdminLogin(false);
          setIsAdminLoggedIn(true);
          setShowAdminDashboard(true);
        }} 
      />

      {/* Sticky Book Button (Mobile) */}
      <div className="md:hidden fixed bottom-0 left-0 w-full p-4 bg-white border-t border-slate-200 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-40">
        <button 
          onClick={() => scrollToSection('appointment')}
          className="w-full bg-teal-600 text-white py-3.5 rounded-xl font-bold shadow-md active:scale-95 transition-transform flex items-center justify-center"
        >
          <Calendar className="w-5 h-5 mr-2" />
          Book Appointment
        </button>
      </div>
      
      {/* Sticky Book Button (Desktop) */}
      <button 
        onClick={() => scrollToSection('appointment')}
        className="hidden md:flex fixed bottom-8 right-8 bg-teal-600 hover:bg-teal-700 text-white p-4 rounded-full shadow-2xl hover:shadow-teal-600/30 transition-all z-40 group items-center"
      >
        <Calendar className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 ease-in-out whitespace-nowrap font-semibold">
          Book Appointment
        </span>
      </button>
    </div>
  );
}
