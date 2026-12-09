'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What is CampusConnect?',
    answer:
      'CampusConnect is a proposed platform concept designed to help university students discover campus activities, clubs, workshops, competitions, and registration opportunities in one unified place. It is currently under development as part of a university marketing campaign and does not yet exist as a functional application or service.',
  },
  {
    question: 'Is the CampusConnect app currently available for download?',
    answer:
      'No. There is no mobile app, web application, or downloadable software available at this time. This website represents the concept and proposed user experience only. Any future app release would be announced through official university channels.',
  },
  {
    question: 'Are the events and categories shown on this website real and confirmed?',
    answer:
      'No. All event listings, categories, dates, venues, and event counts shown on this website are illustrative examples created to demonstrate the proposed discovery experience. They do not represent real events, confirmed schedules, or actual registration opportunities.',
  },
  {
    question: 'Can I register for events through this website?',
    answer:
      'No. Registration functionality is not implemented. The "Explore" buttons and CTAs on this website are either disabled placeholders or navigate to other sections of this concept page. In the proposed future implementation, CampusConnect would link to official registration forms (Google Forms, university portals, Eventbrite, etc.) but would not process registrations directly.',
  },
  {
    question: 'Does CampusConnect have official university endorsement?',
    answer:
      'CampusConnect is a proposed concept being developed for a university marketing campaign. It is not an official university application, service, or endorsed platform. Any future official status would be communicated through authorized university channels.',
  },
  {
    question: 'How can students help shape the CampusConnect concept?',
    answer:
      'Students can share their interest and feedback through the early-access survey (to be implemented in Phase 4 via Google Forms). This input helps the development team understand student needs, prioritize features, and evaluate whether to proceed with building the actual platform.',
  },
  {
    question: 'Will my personal data be collected on this website?',
    answer:
      'This Phase 2 concept website does not collect any personal data. There are no functional forms, account creation flows, or analytics tracking implemented. If a Google Form is integrated in Phase 4, its own privacy policy and data collection practices would apply.',
  },
  {
    question: 'When will the actual CampusConnect platform launch?',
    answer:
      'There is no confirmed launch timeline. The project is in early concept validation phases. The decision to proceed with full development depends on student interest, stakeholder feedback, and institutional approval. Updates would be shared through this website and official channels if the project advances.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-slate-50"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700 mb-4">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Your Questions, Answered
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Honest answers about what CampusConnect is, what it isn\'t, and where things stand.
          </p>
        </div>

        <dl className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl border border-slate-100 overflow-hidden">
              <dt>
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-base font-medium text-slate-900 pr-4">{faq.question}</span>
                  <svg
                    className={`flex-shrink-0 h-5 w-5 text-slate-400 transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </dt>
              {openIndex === index && (
                <dd className="px-6 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 animate-in fade-in-0 ease-out duration-200">
                  {faq.answer}
                </dd>
              )}
            </div>
          ))}
        </dl>

        <div className="mt-12 p-6 rounded-xl bg-white border border-slate-100 text-center">
          <p className="text-sm text-slate-600">
            Didn't find your question?
            <a
              href="#interest"
              className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2"
            >
              Share your interest
            </a>
            {' '}
            and we'll address it in future updates.
          </p>
        </div>
      </div>
    </section>
  );
}