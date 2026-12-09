interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  eventCount: string;
  color: string;
  bgColor: string;
}

const categories: Category[] = [
  {
    id: 'technical',
    title: 'Technical Workshops',
    description: 'Hands-on sessions covering modern frameworks, cloud technologies, AI/ML, and development practices.',
    icon: 'code',
    eventCount: '12+ events',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    id: 'hackathons',
    title: 'Hackathons & Competitions',
    description: 'Build innovative solutions, compete for prizes, and showcase your skills in weekend-long events.',
    icon: 'trophy',
    eventCount: '8+ events',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
  {
    id: 'cultural',
    title: 'Cultural Activities',
    description: 'Music, dance, theater, art exhibitions, and festivals celebrating diverse talents and traditions.',
    icon: 'music',
    eventCount: '15+ events',
    color: 'text-pink-600',
    bgColor: 'bg-pink-50',
  },
  {
    id: 'sports',
    title: 'Sports & Fitness',
    description: 'Inter-college tournaments, fitness challenges, yoga sessions, and recreational sports leagues.',
    icon: 'activity',
    eventCount: '20+ events',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    id: 'clubs',
    title: 'Clubs & Communities',
    description: 'Join student-led communities for photography, robotics, debate, entrepreneurship, and more.',
    icon: 'users',
    eventCount: '50+ clubs',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    id: 'career',
    title: 'Career & Networking',
    description: 'Industry talks, career fairs, resume workshops, alumni panels, and mentorship programs.',
    icon: 'briefcase',
    eventCount: '10+ events',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
  },
];

function CategoryIcon({ icon, color }: { icon: string; color: string }) {
  const icons = {
    code: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 16l4-16M6 12a4 4 0 11-8 0 4 4 0 018 0m16 0a4 4 0 11-8 0 4 4 0 018 0" />
      </svg>
    ),
    trophy: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    music: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2" />
      </svg>
    ),
    activity: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    users: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    briefcase: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  };

  return <div className={`h-12 w-12 rounded-xl ${color} flex items-center justify-center`}>{icons[icon as keyof typeof icons]}</div>;
}

export default function DiscoveryPreview() {
  return (
    <section
      id="discover"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white"
      aria-labelledby="discover-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 mb-4">
            CONCEPT PREVIEW
          </span>
          <h2
            id="discover-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Discover Your Campus
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Explore a curated selection of activity categories. Each category represents the type of
            experiences CampusConnect aims to surface — from technical workshops to cultural
            festivals, all designed to help you find your community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <article
              key={category.id}
              className="group relative p-6 rounded-2xl border border-slate-100 bg-white hover:border-primary-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`mb-4 ${category.bgColor}`}>
                <CategoryIcon icon={category.icon} color={category.color} />
              </div>

              <div className="mb-3">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {category.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{category.description}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-sm font-medium text-slate-500">{category.eventCount}</span>
                <button
                  type="button"
                  className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1 group-hover:gap-2 transition-all"
                  disabled
                  aria-disabled="true"
                >
                  Explore
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-primary-50/0 to-primary-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500 max-w-2xl mx-auto">
            <strong className="text-slate-700">Concept Preview:</strong> The categories, event
            counts, and descriptions above are illustrative examples of the discovery experience
            CampusConnect proposes to provide. They do not represent real events, confirmed
            schedules, or actual registration opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}