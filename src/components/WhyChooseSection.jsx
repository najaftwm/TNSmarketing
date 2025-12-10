import { TrendingUp, Zap, ShieldCheck, HeadphonesIcon, Check } from "lucide-react";

export default function WhyChooseTNS() {
  const benefits = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Real-Time Market Insights",
      desc: "Live data feeds and expert analysis delivered instantly to your dashboard and phone.",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning-Fast Execution",
      desc: "95% of trades executed in milliseconds with zero slippage on major pairs.",
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Fully Licensed & Secure",
      desc: "Bank-grade encryption, segregated funds, and full regulatory compliance.",
      color: "from-blue-600 to-indigo-600",
    },
    {
      icon: <HeadphonesIcon className="w-8 h-8" />,
      title: "24/7 Dedicated Support",
      desc: "Real traders helping real traders — live chat, phone support anytime.",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section className="py-20 md:py-28 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Why Choose{" "}
            <span className="text-teal-400">TNS Trading</span>?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Trusted by over 500,000 traders worldwide for speed, precision, and real results.
          </p>
        </div>

        {/* Feature Cards — NO hover effects at all */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8"
            >
              {/* Static Gradient Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} p-4 mb-6 shadow-xl`}>
                <div className="text-white">{item.icon}</div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Checkmark List (same as your page) */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Daily expert signals & market analysis",
              "Short-term & long-term winning strategies",
              "Precise support & resistance levels",
              "Instant alerts via SMS & app",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 text-gray-200">
                <Check className="w-7 h-7 text-teal-400 flex-shrink-0" />
                <span className="text-lg font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}