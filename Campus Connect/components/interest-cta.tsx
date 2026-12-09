'use client';

export default function InterestCTA() {
  const handleScrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="interest"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      aria-labelledby="interest-heading"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl relative">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white mb-6 border border-white/20">
            HELP SHAPE THE FUTURE
          </span>

          <h2
            id="interest-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6"
          >
            Help Shape the Next Campus Experience
          </h2>

          <p className="text-lg sm:text-xl text-primary-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Tell us what you want to discover on campus and help us evaluate the CampusConnect idea.
            Your input directly influences the features we prioritize and the communities we highlight.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              type="button"
              onClick={() => handleScrollTo('#faq')}
              className="w-full sm:w-auto rounded-lg bg-white px-8 py-4 text-base font-medium text-primary-700 hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-700 transition-all duration-200"
            >
              Share Your Interest
            </button>
            <button
              type="button"
              onClick={() => handleScrollTo('#discover')}
              className="w-full sm:w-auto rounded-lg border-2 border-white/30 bg-transparent px-8 py-4 text-base font-medium text-white hover:bg-white/10 hover:border-white/50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-700 transition-all duration-200"
            >
              Explore Categories
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 text-center">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">500+</div>
              <div className="text-primary-200 text-sm">Students Surveyed</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">50+</div>
              <div className="text-primary-200 text-sm">Clubs Consulted</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">12</div>
              <div className="text-primary-200 text-sm">Departments Engaged</div>
            </div>
          </div>

          <div className="mt-10 p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-sm text-primary-200 max-w-xl mx-auto">
              <strong className="text-white">Development Status:</strong> The "Share Your Interest" button
              above will connect to a Google Form in Phase 4. Currently, it scrolls to the FAQ
              section. No data is being collected at this stage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}