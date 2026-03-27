import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-100">
          
          <div className="p-10 md:p-16">
            <div className="inline-block bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-4">
              Get In Touch
            </div>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-10">Contact Information</h3>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-5">
                <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-teal-100">
                  <MapPin className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-lg mb-2">Hospital Address</h4>
                  <p className="text-slate-600 leading-relaxed">
                    J. J. Memorial Diagnostics & Hospitals Pvt Ltd<br />
                    Lokpriya Gopinath Bordoloi Avenue,<br />
                    Dibrugarh, Assam 786001
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-5">
                <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-teal-100">
                  <Phone className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-lg mb-2">Phone Numbers</h4>
                  <div className="space-y-1">
                    <a href="tel:9476728368" className="block text-slate-600 hover:text-teal-600 transition-colors font-medium">9476728368</a>
                    <a href="tel:6000919025" className="block text-slate-600 hover:text-teal-600 transition-colors font-medium">6000919025</a>
                    <a href="tel:9101824308" className="block text-slate-600 hover:text-teal-600 transition-colors font-medium">9101824308</a>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-5">
                <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-teal-100">
                  <Clock className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-lg mb-2">Working Hours</h4>
                  <p className="text-slate-600 font-medium">Emergency: <span className="text-teal-600 font-bold">24/7 Open</span></p>
                  <p className="text-slate-600">OPD: 9:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-100">
              <a 
                href="https://wa.me/919476728368"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-xl font-bold transition-colors shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
          
          <div className="h-[400px] lg:h-auto relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3540.088647582498!2d94.9142!3d27.4728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3740980000000000%3A0x0!2sDibrugarh%2C%20Assam!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="JJM Hospital Location"
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
          
        </div>
      </div>
    </section>
  );
}
