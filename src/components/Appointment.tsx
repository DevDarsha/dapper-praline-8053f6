import React, { useState } from 'react';
import { CheckCircle2, Phone, MessageCircle, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const WHATSAPP_NUMBER = "919476728368";

export default function Appointment() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const newBooking = {
      id: `APT-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      patient: formData.get('name') as string,
      phone: formData.get('mobile') as string,
      email: formData.get('email') as string,
      service: formData.get('service') as string,
      date: formData.get('date') as string,
      time: formData.get('time') as string,
      status: 'Scheduled',
      createdAt: new Date().toISOString()
    };

    setTimeout(() => {
      try {
        const existingBookings = JSON.parse(localStorage.getItem('jjm_appointments') || '[]');
        localStorage.setItem('jjm_appointments', JSON.stringify([newBooking, ...existingBookings]));
        window.dispatchEvent(new Event('storage'));
      } catch (error) {
        console.error("Failed to save booking", error);
      }

      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        form.reset();
      }, 5000);
    }, 1500);
  };

  return (
    <section id="appointment" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-teal-100/50 blur-3xl"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-mint-100/50 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(15,118,110,0.08)] border border-slate-100">
          <div className="grid lg:grid-cols-5">
            
            {/* Left Side: Info & Image */}
            <div className="lg:col-span-2 bg-teal-900 text-white relative overflow-hidden flex flex-col">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop" 
                  alt="Doctor" 
                  className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-teal-900/80 to-teal-900"></div>
              </div>
              
              <div className="relative z-10 p-10 md:p-12 flex-grow flex flex-col justify-center">
                <div className="inline-block bg-teal-800/50 backdrop-blur-sm border border-teal-700 text-teal-100 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-6 w-max">
                  Book Online
                </div>
                <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4 leading-tight">Schedule Your Visit Today</h3>
                <p className="text-teal-100/80 mb-10 text-lg">
                  Skip the queue. Book your appointment or surgery package online and our team will confirm your slot.
                </p>
                
                <div className="space-y-6 mt-auto">
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center space-x-4">
                    <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-teal-200 font-medium">Emergency Line</p>
                      <p className="text-lg font-bold">9476728368</p>
                    </div>
                  </div>
                  
                  <a 
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=I%20would%20like%20to%20book%20an%20appointment`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366]/10 hover:bg-[#25D366]/20 backdrop-blur-md border border-[#25D366]/30 p-4 rounded-2xl flex items-center space-x-4 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-teal-200 font-medium">Instant Booking</p>
                      <p className="text-lg font-bold text-white">WhatsApp Us</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            
            {/* Right Side: Form */}
            <div className="lg:col-span-3 p-10 md:p-12 lg:p-16 bg-white">
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center mb-6 relative">
                    <div className="absolute inset-0 rounded-full border-4 border-teal-500 border-t-transparent animate-spin"></div>
                    <CheckCircle2 className="w-12 h-12 text-teal-500 absolute" />
                  </div>
                  <h4 className="text-3xl font-heading font-bold text-slate-900 mb-4">Appointment Confirmed Successfully!</h4>
                  <p className="text-slate-500 mb-8 max-w-md text-lg">
                    Thank you for choosing JJM Hospital. We have received your request and our desk will contact you shortly.
                  </p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-full font-semibold transition-colors"
                  >
                    Book Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-bold text-slate-700">Patient Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name"
                        required
                        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-slate-50 hover:bg-slate-100 focus:bg-white"
                        placeholder="Full Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="mobile" className="text-sm font-bold text-slate-700">Mobile Number *</label>
                      <input 
                        type="tel" 
                        id="mobile" 
                        name="mobile"
                        required
                        pattern="[0-9]{10}"
                        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-slate-50 hover:bg-slate-100 focus:bg-white"
                        placeholder="10-digit number"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold text-slate-700">Email Address (Optional)</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-slate-50 hover:bg-slate-100 focus:bg-white"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-bold text-slate-700">Select Service/Package *</label>
                    <div className="relative">
                      <select 
                        id="service" 
                        name="service"
                        required
                        className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-slate-50 hover:bg-slate-100 focus:bg-white appearance-none pr-10"
                      >
                        <option value="">-- Select a Service --</option>
                        <option value="General Consultation">General Consultation</option>
                        <option value="Maternity Cesarean Case">Maternity Cesarean Case - ₹25,000</option>
                        <option value="Gallbladder Open Surgery">Gallbladder Open Surgery - ₹34,780</option>
                        <option value="Gallbladder Laparoscopic">Gallbladder Laparoscopic Surgery - ₹39,220</option>
                        <option value="Open Appendicectomy">Open Appendicectomy - ₹30,780</option>
                        <option value="Other">Other / Not Sure</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="date" className="text-sm font-bold text-slate-700">Preferred Date *</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                          <CalendarIcon className="w-5 h-5 text-slate-400" />
                        </div>
                        <input 
                          type="date" 
                          id="date" 
                          name="date"
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full pl-11 pr-5 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-slate-50 hover:bg-slate-100 focus:bg-white"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="time" className="text-sm font-bold text-slate-700">Preferred Time Slot *</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                          <Clock className="w-5 h-5 text-slate-400" />
                        </div>
                        <select 
                          id="time" 
                          name="time"
                          required
                          className="w-full pl-11 pr-10 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-slate-50 hover:bg-slate-100 focus:bg-white appearance-none"
                        >
                          <option value="">-- Select Time --</option>
                          <option value="Morning (9 AM - 1 PM)">Morning (9 AM - 1 PM)</option>
                          <option value="Evening (4 PM - 8 PM)">Evening (4 PM - 8 PM)</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-[0_4px_14px_0_rgba(15,118,110,0.39)] hover:shadow-[0_6px_20px_rgba(15,118,110,0.23)] hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none mt-4 flex justify-center items-center"
                  >
                    {status === 'submitting' ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : 'Confirm Booking'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
