interface Step {
  number: string;
  title: string;
  description: string;
  icon: string;
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Explore',
    description:
      'Browse a unified feed of campus activities — workshops, hackathons, cultural events, sports tournaments, club meetups, and career opportunities — all in one place, no more scattered WhatsApp groups or notice boards.',
    icon: 'search',
  },
  {
    number: '02',
    title: 'Find Your Fit',
    description:
      'Filter by interest, date, category, or skill level. Save preferences to get personalized suggestions. Discover communities that match your passions, whether you\'re into competitive coding, street photography, or intramural cricket.',
    icon: 'filter',
  },
  {
    number: '03',
    title: 'Take Part',
    description:
      'Access official event details, registration links, venue information, and organizer contacts directly. Get timely reminders for events you\'ve marked. Share opportunities with friends and coordinate participation together.',
    icon: 'check',
  },
];

function StepIcon({ icon }: { icon: string }) {
  const icons = {
    search: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    filter: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      </svg>
    ),
    check: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return <div className="h-12 w-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600">{icons[icon as keyof typeof icons]}</div>;
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-slate-50"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 mb-4">
            HOW IT WORKS
          </span>
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Three Steps to Your Next Experience
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            CampusConnect simplifies the journey from curiosity to participation. Here is how the
            proposed experience would work.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className="relative p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="absolute -top-4 left-8">
                <span className="bg-white px-3 text-2xl font-bold text-primary-600">{step.number}</span>
              </div>

              <div className="mb-6">
                <StepIcon icon={step.icon} />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed">{step.description}</p>

              {index < steps.length - 1 && (
                <div className="absolute top-2 right-0 w-full h-0.5 bg-gradient-to-r from-primary-200 to-transparent hidden md:block" aria-hidden="true" />
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500 max-w-2xl mx-auto">
            <strong className="text-slate-700">Proposed Experience:</strong> The steps above describe
            the intended user journey for the CampusConnect concept. This functionality is not yet
            implemented and represents the planned product vision.
          </p>
        </div>
      </div>
    </section>
  );
}