import { Shield, Award, HeartPulse, Clock } from 'lucide-react';

export default function TrustBar() {
  const items = [
    { icon: Clock, title: "Emergency Support", desc: "24/7 Available" },
    { icon: Award, title: "Certified Doctors", desc: "Expert Professionals" },
    { icon: Shield, title: "Affordable Pricing", desc: "Transparent Costs" },
    { icon: HeartPulse, title: "Fast Service", desc: "Quick Response" },
  ];

  return (
    <div className="bg-slate-50 relative z-20 -mt-10 mb-10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 divide-x-0 md:divide-x divide-slate-100">
            {items.map((item, i) => (
              <div key={i} className={`flex items-center space-x-4 ${i !== 0 ? 'md:pl-8' : ''}`}>
                <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-sm md:text-base">{item.title}</h4>
                  <p className="text-xs md:text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
