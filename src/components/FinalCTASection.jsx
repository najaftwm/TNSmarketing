function FinalCTASection() {
  return (
    <section className="bg-gradient-to-r from-teal-600 to-blue-600 py-14 px-4">
      <div className="max-w-5xl mx-auto text-center space-y-4 text-white">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Elevate Your Trading?
        </h2>
        <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
          Join thousands of traders using TNS Trading to make smarter, faster decisions.
        </p>
        <div className="flex justify-center">
          <a
            href="#register"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-teal-700 font-semibold hover:bg-slate-100 transition shadow-lg"
          >
            Get Started — It&apos;s Free
          </a>
        </div>
      </div>
    </section>
  );
}

export default FinalCTASection;

