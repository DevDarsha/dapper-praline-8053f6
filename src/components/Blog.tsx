import React from 'react';
import { Calendar, ArrowRight, User } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: "10 Essential Tips for a Healthy Heart",
    excerpt: "Discover simple lifestyle changes that can significantly improve your cardiovascular health and prevent heart disease.",
    category: "Health Tips",
    date: "March 24, 2026",
    author: "Dr. Sharma",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "JJM Hospital Introduces Advanced Laparoscopic Surgery",
    excerpt: "We are proud to announce the addition of state-of-the-art laparoscopic equipment to provide minimally invasive surgical options.",
    category: "Hospital News",
    date: "March 18, 2026",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Understanding Seasonal Allergies and Prevention",
    excerpt: "Spring is here, and so are allergies. Learn how to identify symptoms early and protect yourself and your family.",
    category: "Wellness",
    date: "March 10, 2026",
    author: "Dr. Gogoi",
    image: "https://images.unsplash.com/photo-1584362917165-526a968579e8?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-teal-600 tracking-wider uppercase mb-2">Our Blog</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">Latest News & Health Tips</h3>
          <p className="text-slate-600 text-lg">
            Stay updated with the latest medical advancements, hospital news, and expert health advice from our specialists.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:border-teal-100 transition-all group flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center space-x-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1.5 text-teal-600" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1.5 text-teal-600" />
                    {post.author}
                  </div>
                </div>
                
                <h4 className="text-xl font-heading font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                  {post.title}
                </h4>
                
                <p className="text-slate-600 mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                
                <a href="#" className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700 transition-colors mt-auto">
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-3 rounded-full text-base font-semibold transition-all inline-flex items-center justify-center">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
}
