import type { CampusEvent, EventCategory } from '@/types/event';

interface EventCardProps {
  event: CampusEvent;
}

function getCategoryIcon(category: EventCategory) {
  const icons: Record<EventCategory, React.ReactNode> = {
    Workshops: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 16l4-16M6 12a4 4 0 11-8 0 4 4 0 018 0m16 0a4 4 0 11-8 0 4 4 0 018 0" />
      </svg>
    ),
    Hackathons: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    Cultural: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2" />
      </svg>
    ),
    Sports: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    Clubs: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    Career: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  };

  return icons[category];
}

function getCategoryColors(category: EventCategory) {
  const colors: Record<EventCategory, { bg: string; text: string; border: string }> = {
    Workshops: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-100' },
    Hackathons: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-100' },
    Cultural: { bg: 'bg-pink-50', text: 'text-pink-700', border: 'border-pink-100' },
    Sports: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-100' },
    Clubs: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-100' },
    Career: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-100' },
  };

  return colors[category];
}

export default function EventCard({ event }: EventCardProps) {
  const categoryColors = getCategoryColors(event.category);
  const categoryIcon = getCategoryIcon(event.category);

  return (
    <article className="group bg-white rounded-2xl border border-slate-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 flex flex-col h-full">
      <div className="flex items-start gap-3 mb-4">
        <div className={`flex-shrink-0 h-12 w-12 rounded-xl ${categoryColors.bg} flex items-center justify-center ${categoryColors.text}`}>
          {categoryIcon}
        </div>
        <div className="flex-1 min-w-0">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColors.bg} ${categoryColors.text} ${categoryColors.border}`}>
            {event.category}
          </span>
        </div>
      </div>

      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
        {event.title}
      </h3>

      <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
        {event.description}
      </p>

      {event.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4" aria-label="Event tags">
          {event.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs font-medium bg-slate-50 text-slate-600 rounded-full border border-slate-100"
            >
              {tag}
            </span>
          ))}
          {event.tags.length > 4 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-slate-50 text-slate-500 rounded-full border border-slate-100">
              +{event.tags.length - 4} more
            </span>
          )}
        </div>
      )}

      {event.format && (
        <div className="flex items-center gap-2 text-xs text-slate-500 pt-3 border-t border-slate-100">
          <svg className="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
          </svg>
          <span className="font-medium text-slate-600">{event.format}</span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-primary-50/0 to-primary-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
    </article>
  );
}