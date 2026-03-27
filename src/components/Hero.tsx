import { motion } from 'motion/react';
import { ChevronRight, Shield, Activity, Users } from 'lucide-react';

export default function Hero({ scrollToSection }: { scrollToSection: (id: string) => void }) {
  return (
    <section id="home" className="relative pt-24 pb-32 lg:pt-32 lg:pb-48 overflow-hidden bg-teal-900">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1551076805-e18690c5e531?q=80&w=2070&auto=format&fit=crop" 
          alt="Hospital Environment" 
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900 via-teal-900/90 to-transparent"></div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-72 h-72 bg-mint-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md text-teal-50 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400"></span>
              </span>
              <span>Accepting New Patients</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6"
            >
              JJM Hospital <br/><span className="text-teal-300">Dibrugarh</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-teal-50 mb-8 max-w-xl leading-relaxed font-light"
            >
              Advanced Care, Trusted Service. We provide world-class healthcare with compassion, advanced technology, and a team of expert medical professionals.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button 
                onClick={() => scrollToSection('appointment')}
                className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-full text-base font-bold transition-all shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:shadow-[0_0_30px_rgba(20,184,166,0.6)] flex items-center justify-center group"
              >
                Book Appointment
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full text-base font-semibold transition-all flex items-center justify-center"
              >
                View Services
              </button>
            </motion.div>
          </div>

          {/* Floating Cards */}
          <div className="hidden lg:block relative h-[500px]">
             <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="absolute top-10 right-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl w-64 transform rotate-3 hover:rotate-0 transition-transform"
             >
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-teal-300" />
                </div>
                <h3 className="text-white font-heading font-bold text-lg mb-1">24/7 Care</h3>
                <p className="text-teal-100 text-sm">Round-the-clock emergency and medical support.</p>
             </motion.div>

             <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="absolute top-1/2 -translate-y-1/2 left-0 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl w-64 transform -rotate-3 hover:rotate-0 transition-transform z-10"
             >
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
                  <Activity className="w-6 h-6 text-teal-300" />
                </div>
                <h3 className="text-white font-heading font-bold text-lg mb-1">Affordable Packages</h3>
                <p className="text-teal-100 text-sm">Transparent pricing for all major surgeries.</p>
             </motion.div>

             <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="absolute bottom-10 right-20 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl w-64 transform rotate-2 hover:rotate-0 transition-transform"
             >
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-teal-300" />
                </div>
                <h3 className="text-white font-heading font-bold text-lg mb-1">Expert Doctors</h3>
                <p className="text-teal-100 text-sm">Highly qualified and experienced specialists.</p>
             </motion.div>
          </div>
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-[50px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.21,198.39,108.14Z" className="fill-slate-50"></path>
        </svg>
      </div>
    </section>
  );
}
