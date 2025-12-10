import { Star } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Alexander Chen",
      location: "Singapore",
      text: "The execution speed and reliability are unmatched. My orders fill instantly, and withdrawals arrive the same day. TNS has become essential to my trading routine.",
    },
    {
      name: "Sofia Martinez",
      location: "Madrid, Spain",
      text: "I've been trading for 7 years across multiple brokers. TNS offers the cleanest platform, most accurate data, and best customer support I've ever experienced.",
    },
    {
      name: "Michael Okafor",
      location: "Lagos, Nigeria",
      text: "As a full-time trader, consistency matters most. TNS delivers 99.9% uptime, transparent spreads, and real 24/7 support — not just a chat bot.",
    },
  ];

  return (
    <section className="py-24 md:py-32 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
          What Our Traders Say
        </h2>
        <p className="text-xl text-gray-300 mb-16">
          Trusted by over 500,000 traders worldwide
        </p>

        {/* Testimonial Cards — NO hover effects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10"
            >
              {/* 5 Gold Stars */}
              <div className="flex justify-center gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-200 text-lg leading-relaxed mb-10 italic">
                "{t.text}"
              </p>

              {/* Avatar + Name */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 
                                 flex items-center justify-center text-2xl font-bold text-white mb-4 shadow-lg">
                  {t.name.charAt(0)}
                </div>
                <h4 className="text-white font-semibold text-xl">{t.name}</h4>
                <p className="text-gray-400 text-sm">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}