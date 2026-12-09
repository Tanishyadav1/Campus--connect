interface Feature {
  title: string;
  description: string;
  icon: string;
  status: 'planned' | 'proposed';
}

const features: Feature[] = [
  {
    title: 'One Discovery Starting Point',
    description:
      'A single, searchable hub aggregating events from clubs, departments, student councils, and external partners — eliminating the need to check multiple channels.',
    icon: 'hub',
    status: 'proposed',
  },
  {
    title: 'Interest-Based Exploration',
    description:
      'Personalized feeds based on selected interests, academic programs, and past participation. Smart categorization helps you find relevant opportunities faster.',
    icon: 'heart',
    status: 'planned',
  },
  {
    title: 'Clear Event Information',
    description:
      'Standardized event cards with date, time, venue, eligibility, organizer details, and direct links to official registration — no more incomplete posters or missing details.',
    icon: 'info',
    status: 'proposed',
  },
  {
    title: 'Easier Access to Registration',
    description:
      'Deep links to official Google Forms, Eventbrite, university portals, or club sign-up sheets. One tap from discovery to registration without hunting for links.',
    icon: 'link',
    status: 'proposed',
  },
  {
    title: 'Optional Reminders (Future)',
    description:
      'Planned: Calendar integration and push notifications for saved events, registration deadlines, and waitlist updates. Opt-in only, privacy-respecting.',
    icon: 'bell',
    status: 'planned',
  },
];

function FeatureIcon({ icon }: { icon: string }) {
  const icons = {
    hub: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    heart: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    info: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    link: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    bell: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
  };

  return <div className="h-12 w-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600">{icons[icon as keyof typeof icons]}</div>;
}

function StatusBadge({ status }: { status: 'planned' | 'proposed' }) {
  if (status === 'planned') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
        Planned
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700">
      Proposed
    </span>
  );
}

export default function Features() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 mb-4">
            KEY BENEFITS
          </span>
          <h2
            id="features-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Designed for Student Life
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            CampusConnect focuses on solving real discovery problems faced by students every day.
            Each benefit below reflects a core design principle of the proposed platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-lg hover:border-primary-100 transition-all duration-300"
            >
              <div className="mb-4">
                <FeatureIcon icon={feature.icon} />
              </div>

              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-900">{feature.title}</h3>
                <StatusBadge status={feature.status} />
              </div>

              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}