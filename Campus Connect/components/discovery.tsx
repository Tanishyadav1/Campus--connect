'use client';

import { useState, useMemo, useCallback } from 'react';
import EventSearch from './event-search';
import EventCategoryFilter from './event-category-filter';
import EventCard from './event-card';
import EventEmptyState from './event-empty-state';
import { sampleEvents, getAllCategories, searchEvents, getEventsByCategory } from '@/data/events';
import type { CampusEvent, EventCategory } from '@/types/event';

export default function Discovery() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'All Activities'>('All Activities');

  const categories = useMemo(() => ['All Activities', ...getAllCategories()] as const, []);

  // First filter by category, then by search query
  const categoryFilteredEvents = useMemo(() => {
    return getEventsByCategory(selectedCategory);
  }, [selectedCategory]);

  const filteredEvents = useMemo(() => {
    return searchEvents(searchQuery, categoryFilteredEvents);
  }, [searchQuery, categoryFilteredEvents]);

  const hasSearchQuery = searchQuery.trim().length > 0;
  const hasCategoryFilter = selectedCategory !== 'All Activities';

  const handleReset = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All Activities');
  }, []);

  const resultCount = filteredEvents.length;
  const resultLabel = resultCount === 1 ? 'activity' : 'activities';

  return (
    <section
      id="discover"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white"
      aria-labelledby="discover-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 mb-4">
            CONCEPT PREVIEW
          </span>
          <h2
            id="discover-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Discover Campus Activities
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Explore and search illustrative campus activities. All events are examples for the
            CampusConnect concept preview.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="mb-8 space-y-4 sm:flex sm:items-center sm:justify-between sm:space-y-0 sm:space-x-4">
          <EventSearch
            onSearch={setSearchQuery}
            value={searchQuery}
            placeholder="Search workshops, clubs, hackathons..."
          />
          <EventCategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={categories}
          />
        </div>

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-medium text-slate-600" aria-live="polite">
            <span className="text-primary-600">{resultCount}</span> {resultLabel} found
          </p>
          {(hasSearchQuery || hasCategoryFilter) && (
            <button
              type="button"
              onClick={handleReset}
              className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1 transition-colors"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset filters
            </button>
          )}
        </div>

        {/* Concept Preview Notice */}
        <div className="mb-8 p-4 rounded-xl bg-primary-50 border border-primary-100">
          <p className="text-sm text-primary-700 text-center">
            <strong>Concept Preview:</strong> All events, descriptions, and details shown below are
            illustrative examples created to demonstrate the CampusConnect discovery experience. They
            do not represent real events, confirmed schedules, or actual registration opportunities.
          </p>
        </div>

        {/* Event Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list" aria-label="Campus activities">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <EventEmptyState
              onReset={handleReset}
              hasSearchQuery={hasSearchQuery}
              hasCategoryFilter={hasCategoryFilter}
            />
          )}
        </div>
      </div>
    </section>
  );
}