import { Baby, Activity, Stethoscope, HeartPulse, ArrowRight } from 'lucide-react';

export default function Services({ scrollToSection }: { scrollToSection: (id: string) => void }) {
  const packages = [
    { 
      title: "Maternity Cesarean Case", 
      price: "25,000", 
      icon: Baby,
      desc: "Complete care for mother and baby with advanced facilities.",
      badge: "Popular"
    },
    { 
      title: "Gallbladder Open Surgery", 
      price: "34,780", 
      icon: Activity,
      desc: "Traditional surgical approach with expert post-op care.",
      badge: null
    },
    { 
      title: "Gallbladder Laparoscopic", 
      price: "39,220", 
      icon: Stethoscope,
      desc: "Minimally invasive surgery for faster recovery.",
      badge: "Recommended"
    },
    { 
      title: "Open Appendicectomy", 
      price: "30,780", 
      icon: HeartPulse,
      desc: "Safe and effective removal of the appendix.",
      badge: "Affordable"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-4">
            Services & Packages
          </div>
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-6">Affordable Surgery Packages</h3>
          <p className="text-slate-600 text-lg">Transparent pricing with no hidden costs. We believe in providing top-tier medical care that is accessible to everyone.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, i) => (
            <div key={i} className="group relative bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_8px_30px_rgba(15,118,110,0.1)] hover:border-teal-200 transition-all duration-300 transform hover:-translate-y-1">
              {pkg.badge && (
                <div className="absolute top-0 right-6 -translate-y-1/2 bg-teal-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                  {pkg.badge}
                </div>
              )}
              
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:scale-110 transition-all duration-300">
                <pkg.icon className="w-8 h-8 text-teal-600 group-hover:text-white transition-colors" />
              </div>
              
              <h4 className="text-xl font-heading font-bold text-slate-900 mb-3 min-h-[56px] leading-tight">{pkg.title}</h4>
              <p className="text-slate-500 text-sm mb-6 line-clamp-2">{pkg.desc}</p>
              
              <div className="flex items-baseline mb-8 pb-6 border-b border-slate-100">
                <span className="text-3xl font-extrabold text-teal-700">₹{pkg.price}</span>
              </div>
              
              <button 
                onClick={() => {
                  const select = document.getElementById('service') as HTMLSelectElement;
                  if (select) select.value = pkg.title;
                  scrollToSection('appointment');
                }}
                className="w-full py-3.5 rounded-xl bg-slate-50 text-teal-700 font-bold hover:bg-teal-600 hover:text-white transition-colors flex items-center justify-center group/btn"
              >
                Book Now
                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500 font-medium bg-slate-50 inline-block px-6 py-2 rounded-full">* Terms and Conditions Apply. Prices may vary based on specific patient conditions.</p>
        </div>
      </div>
    </section>
  );
}
