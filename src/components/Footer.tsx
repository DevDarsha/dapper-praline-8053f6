import { Facebook, Twitter, Instagram, ChevronRight, MapPin, Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-teal-100/70 py-16 border-t border-teal-900">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg">
                JJ
              </div>
              <span className="text-2xl font-heading font-bold text-white">JJM Hospital</span>
            </div>
            <p className="text-sm leading-relaxed mb-8">
              Advanced Care, Trusted Service. Providing quality healthcare to the people of Assam with modern facilities and expert professionals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all transform hover:-translate-y-1">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all transform hover:-translate-y-1">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-teal-900 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all transform hover:-translate-y-1">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold mb-6 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {['Home', 'About Us', 'Services & Packages', 'Doctors', 'Blog', 'Testimonials', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-teal-400 transition-colors flex items-center group">
                    <ChevronRight className="w-3 h-3 mr-2 text-teal-600 group-hover:text-teal-400 transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold mb-6 uppercase text-sm tracking-wider">Our Services</h4>
            <ul className="space-y-3 text-sm">
              {['Maternity Care', 'General Surgery', 'Laparoscopic Surgery', 'Emergency Care', 'Diagnostics', 'Pharmacy'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-teal-400 transition-colors flex items-center group">
                    <ChevronRight className="w-3 h-3 mr-2 text-teal-600 group-hover:text-teal-400 transition-colors" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold mb-6 uppercase text-sm tracking-wider">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-teal-500 flex-shrink-0" />
                <span>Lokpriya Gopinath Bordoloi Avenue, Dibrugarh, Assam 786001</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-teal-500 flex-shrink-0" />
                <span>9476728368, 6000919025</span>
              </li>
              <li className="flex items-center">
                <MessageCircle className="w-5 h-5 mr-3 text-teal-500 flex-shrink-0" />
                <span>WhatsApp: 9476728368</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-teal-900 text-sm text-center flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} J. J. Memorial Diagnostics & Hospitals Pvt Ltd. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
