'use client';

interface EventEmptyStateProps {
  onReset: () => void;
  hasSearchQuery: boolean;
  hasCategoryFilter: boolean;
}

export default function EventEmptyState({
  onReset,
  hasSearchQuery,
  hasCategoryFilter,
}: EventEmptyStateProps) {
  const getMessage = () => {
    if (hasSearchQuery && hasCategoryFilter) {
      return 'No activities match your search and category filter.';
    } else if (hasSearchQuery) {
      return 'No activities found for your search.';
    } else if (hasCategoryFilter) {
      return 'No activities in this category.';
    }
    return 'No activities available.';
  };

  const getDescription = () => {
    if (hasSearchQuery || hasCategoryFilter) {
      return 'Try adjusting your search terms or filters to find what you\'re looking for.';
    }
    return 'Check back later for new campus activities.';
  };

  return (
    <div className="col-span-full flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center mb-6">
        <svg className="h-10 w-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{getMessage()}</h3>
      <p className="text-slate-600 mb-6 max-w-sm">{getDescription()}</p>
      {(hasSearchQuery || hasCategoryFilter) && (
        <button
          type="button"
          onClick={onReset}
          className="px-6 py-3 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
        >
          Clear search and filters
        </button>
      )}
    </div>
  );
}