import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative background dots */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(#0f766e_1px,transparent_1px)] [background-size:16px_16px] opacity-5"></div>
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=2070&auto=format&fit=crop" 
                alt="Doctor Team" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/60 to-transparent"></div>
            </div>
            {/* Glassmorphism Badge */}
            <div className="absolute -bottom-8 -right-8 bg-white/80 backdrop-blur-xl border border-white/50 p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
              <div className="flex items-center space-x-4 mb-2">
                <div className="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                  <span className="text-2xl font-bold">15+</span>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-lg">Years Experience</h4>
                  <p className="text-sm text-slate-500">Trusted by thousands</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <div className="inline-block bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-4">
              About Us
            </div>
            <h3 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-6 leading-tight">
              J. J. Memorial Diagnostics & Hospitals Pvt Ltd
            </h3>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8">
              <p className="text-slate-600 leading-relaxed text-lg mb-4">
                Located at <strong className="text-teal-700">Lokpriya Gopinath Bordoloi Avenue, Dibrugarh, Assam</strong>, JJM Hospital is a premier healthcare institution committed to delivering exceptional medical care.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our mission is to provide affordable, high-quality, and patient-centric healthcare services. With state-of-the-art infrastructure and a highly experienced team, we ensure every patient receives the best possible treatment.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
              {[
                "Experienced & Certified Staff",
                "Modern Medical Equipment",
                "Patient-Focused Care",
                "24/7 Emergency Services",
                "Affordable Treatment Plans",
                "Advanced Diagnostics"
              ].map((feature, i) => (
                <div key={i} className="flex items-center space-x-3 group">
                  <div className="w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-slate-700 font-medium group-hover:text-teal-700 transition-colors">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
