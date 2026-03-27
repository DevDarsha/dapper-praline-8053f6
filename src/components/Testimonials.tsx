import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Rupali Gogoi",
      service: "Maternity Care",
      text: "I had my delivery at JJM Hospital and the experience was wonderful. The doctors and nurses were extremely supportive and caring throughout my stay. Highly recommended for maternity services in Dibrugarh.",
      rating: 5,
      initial: "R"
    },
    {
      name: "Bikash Sharma",
      service: "Gallbladder Surgery",
      text: "The laparoscopic surgery package was very affordable compared to other hospitals. The procedure was smooth, and I was discharged the next day. The hygiene and facilities are top-notch.",
      rating: 5,
      initial: "B"
    },
    {
      name: "Anjali Dutta",
      service: "General Consultation",
      text: "Very professional environment. The doctors take time to listen to your problems and explain the treatment clearly. The appointment process was also very hassle-free.",
      rating: 4,
      initial: "A"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase mb-4">
            Patient Stories
          </div>
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-4">What Our Patients Say</h3>
          <p className="text-slate-600 text-lg">Real experiences from people who trusted us with their health.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-slate-50 p-8 rounded-3xl relative mt-8">
              <div className="absolute -top-6 left-8 w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white shadow-lg">
                <Quote className="w-5 h-5 fill-current" />
              </div>
              
              <div className="flex space-x-1 mb-6 mt-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className={`w-5 h-5 ${j < review.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`} />
                ))}
              </div>
              
              <p className="text-slate-600 mb-8 leading-relaxed">"{review.text}"</p>
              
              <div className="flex items-center space-x-4 border-t border-slate-200 pt-6">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold text-xl">
                  {review.initial}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900">{review.name}</h4>
                  <p className="text-sm text-teal-600 font-medium">{review.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
