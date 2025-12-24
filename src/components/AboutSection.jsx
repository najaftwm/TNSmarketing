import { TrendingUp, ShieldCheck, Globe, Clock } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
              About <span className="text-teal-400">TNS Trading</span>
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              We deliver professional-grade trading tools and real-time market analytics to help both new and experienced traders make smarter, faster, and more confident decisions.
            </p>

            <p className="text-lg text-gray-400 leading-relaxed mb-12">
              With lightning-fast execution, transparent pricing, bank-level security, and dedicated 24/7 support, TNS Trading has earned the trust of over 500,000 active traders worldwide.
            </p>

            {/* Clean Feature List */}
            <div className="space-y-6">
              <div className="flex items-center gap-5">
                <TrendingUp className="w-8 h-8 text-teal-400 flex-shrink-0" />
                <span className="text-gray-200 font-medium text-lg">Real-Time Market Data & Analytics</span>
              </div>
              <div className="flex items-center gap-5">
                <Clock className="w-8 h-8 text-teal-400 flex-shrink-0" />
                <span className="text-gray-200 font-medium text-lg">Instant Execution & Withdrawals</span>
              </div>
              <div className="flex items-center gap-5">
                <ShieldCheck className="w-8 h-8 text-teal-400 flex-shrink-0" />
                <span className="text-gray-200 font-medium text-lg">Fully Licensed & Regulated</span>
              </div>
              <div className="flex items-center gap-5">
                <Globe className="w-8 h-8 text-teal-400 flex-shrink-0" />
                <span className="text-gray-200 font-medium text-lg">Trusted by 500K+ Traders Globally</span>
              </div>
            </div>
          </div>

          {/* Right: Clean Dashboard Mockup (no glows) */}
          <div className="flex justify-center">
            <div className="w-full max-w-lg lg:max-w-xl">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl">
                {/* Dashboard Header */}
               

                {/* Chart placeholders */}
                <div className="space-y-6">
                  
                  <div className="mb-10 flex items-center gap-4">
                    <img
                      src="/navweb.png"   // change to your actual image name from public folder
                      alt="header logo"
                      className="h-10 w-auto object-contain"
                    />

                    <div className="h-4 bg-gray-700 rounded-full w-48" />
                  </div>
                  <div className="h-64 bg-gray-800/50 rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden">
                    <img
                      src="/appss.png"   // your image inside public folder
                      alt="dashboard demo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Bottom stats */}

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}