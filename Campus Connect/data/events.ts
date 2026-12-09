import type { CampusEvent, EventCategory, EventFormat } from '@/types/event';

const eventCategories: EventCategory[] = [
  'Workshops',
  'Hackathons',
  'Cultural',
  'Sports',
  'Clubs',
  'Career',
];

const eventFormats: EventFormat[] = ['In-person', 'Online', 'Hybrid'];

/**
 * Sample campus events for CampusConnect concept preview.
 * All events, dates, venues, and details are ILLUSTRATIVE ONLY.
 * They do not represent real events, confirmed schedules, or actual registration opportunities.
 */
export const sampleEvents: CampusEvent[] = [
  {
    id: 'evt-001',
    title: 'React & Next.js Fundamentals Workshop',
    description:
      'Learn the basics of React and Next.js through hands-on coding exercises. Covers components, hooks, routing, and server-side rendering. Suitable for beginners with basic JavaScript knowledge.',
    category: 'Workshops',
    format: 'Hybrid',
    tags: ['React', 'Next.js', 'Frontend', 'Beginner'],
  },
  {
    id: 'evt-002',
    title: 'Cloud Computing with AWS Workshop',
    description:
      'Introduction to core AWS services including EC2, S3, Lambda, and RDS. Participants will deploy a simple web application. No prior cloud experience required.',
    category: 'Workshops',
    format: 'Online',
    tags: ['AWS', 'Cloud', 'DevOps', 'Beginner'],
  },
  {
    id: 'evt-003',
    title: 'Machine Learning Basics with Python',
    description:
      'Get started with machine learning using scikit-learn. Covers data preprocessing, model training, evaluation, and common algorithms. Bring your laptop with Python installed.',
    category: 'Workshops',
    format: 'In-person',
    tags: ['Python', 'ML', 'Data Science', 'Beginner'],
  },
  {
    id: 'evt-004',
    title: 'LPU Hackathon 2025: Build for Campus',
    description:
      '48-hour hackathon where students build innovative solutions for campus life challenges. Prizes for best overall, best design, and best social impact. Teams of 2-4.',
    category: 'Hackathons',
    format: 'In-person',
    tags: ['Hackathon', 'Innovation', 'Team', 'Prizes'],
  },
  {
    id: 'evt-005',
    title: 'Code Sprint: Open Source Contribution',
    description:
      'Weekend sprint focused on contributing to open-source projects. Mentors available to guide first-time contributors. Great for building your GitHub portfolio.',
    category: 'Hackathons',
    format: 'Hybrid',
    tags: ['Open Source', 'GitHub', 'Collaboration', 'Portfolio'],
  },
  {
    id: 'evt-006',
    title: 'AI/ML Model Building Competition',
    description:
      'Build and deploy a machine learning model to solve a real-world problem. Dataset provided. Judged on accuracy, creativity, and presentation. Individual or team participation.',
    category: 'Hackathons',
    format: 'Online',
    tags: ['AI', 'ML', 'Competition', 'Data Science'],
  },
  {
    id: 'evt-007',
    title: 'Annual Cultural Fest: Rhythms of LPU',
    description:
      'Three-day cultural festival featuring music, dance, theater, and art exhibitions. Showcases student talent across all departments. Open to all students and faculty.',
    category: 'Cultural',
    format: 'In-person',
    tags: ['Festival', 'Music', 'Dance', 'Arts'],
  },
  {
    id: 'evt-008',
    title: 'Poetry Slam & Open Mic Night',
    description:
      'Evening of spoken word, poetry, and acoustic performances. Open stage for student performers. Refreshments provided. Hosted by the Literary Club.',
    category: 'Cultural',
    format: 'In-person',
    tags: ['Poetry', 'Open Mic', 'Literature', 'Performance'],
  },
  {
    id: 'evt-009',
    title: 'Inter-College Dance Competition',
    description:
      'Compete against teams from other universities in various dance categories: contemporary, hip-hop, classical, and fusion. Professional judges and cash prizes.',
    category: 'Cultural',
    format: 'In-person',
    tags: ['Dance', 'Competition', 'Inter-College', 'Prizes'],
  },
  {
    id: 'evt-010',
    title: 'Inter-College Cricket Tournament',
    description:
      'Annual cricket tournament with teams from different departments and colleges. League format followed by knockout stages. Matches played on campus grounds.',
    category: 'Sports',
    format: 'In-person',
    tags: ['Cricket', 'Tournament', 'Team Sports', 'Outdoor'],
  },
  {
    id: 'evt-011',
    title: 'Yoga & Mindfulness Sessions',
    description:
      'Weekly guided yoga and meditation sessions for stress relief and wellness. Suitable for all levels. Mats provided. Held in the campus wellness center.',
    category: 'Sports',
    format: 'In-person',
    tags: ['Yoga', 'Wellness', 'Meditation', 'Fitness'],
  },
  {
    id: 'evt-012',
    title: 'Campus Fitness Challenge',
    description:
      'Month-long fitness challenge with weekly goals: steps, workouts, and nutrition tracking. Leaderboard and prizes for top participants. Individual and team categories.',
    category: 'Sports',
    format: 'Hybrid',
    tags: ['Fitness', 'Challenge', 'Health', 'Leaderboard'],
  },
  {
    id: 'evt-013',
    title: 'Photography Club: Photo Walks & Workshops',
    description:
      'Weekly photo walks around campus and nearby locations. Monthly workshops on composition, lighting, and editing. Open to all skill levels. Bring any camera.',
    category: 'Clubs',
    format: 'In-person',
    tags: ['Photography', 'Creative', 'Weekly', 'Workshops'],
  },
  {
    id: 'evt-014',
    title: 'Robotics Club: Arduino & IoT Projects',
    description:
      'Hands-on sessions building robots and IoT devices using Arduino and Raspberry Pi. Covers sensors, actuators, and programming. No prior hardware experience needed.',
    category: 'Clubs',
    format: 'In-person',
    tags: ['Robotics', 'Arduino', 'IoT', 'Hardware'],
  },
  {
    id: 'evt-015',
    title: 'Debate Society: Weekly Debates & Training',
    description:
      'Weekly debate sessions on current topics. Training in argumentation, public speaking, and critical thinking. Participate in inter-college tournaments.',
    category: 'Clubs',
    format: 'Hybrid',
    tags: ['Debate', 'Public Speaking', 'Critical Thinking', 'Competitions'],
  },
  {
    id: 'evt-016',
    title: 'Entrepreneurship Cell: Startup Weekend',
    description:
      '54-hour event where participants pitch ideas, form teams, and build a startup prototype. Mentorship from founders and investors. Final pitch to judges.',
    category: 'Clubs',
    format: 'In-person',
    tags: ['Entrepreneurship', 'Startup', 'Mentorship', 'Pitching'],
  },
  {
    id: 'evt-017',
    title: 'Tech Career Fair: Industry Connect',
    description:
      'Meet recruiters from top tech companies. Resume reviews, mock interviews, and networking sessions. Open to all engineering and technology students.',
    category: 'Career',
    format: 'In-person',
    tags: ['Career Fair', 'Recruitment', 'Networking', 'Tech'],
  },
  {
    id: 'evt-018',
    title: 'Resume Building & Interview Prep Workshop',
    description:
      'Learn to craft an effective resume and prepare for technical and behavioral interviews. Includes one-on-one resume review sessions with industry professionals.',
    category: 'Career',
    format: 'Hybrid',
    tags: ['Resume', 'Interview', 'Career Prep', 'Professional Development'],
  },
  {
    id: 'evt-019',
    title: 'Alumni Mentorship Panel: Career Journeys',
    description:
      'LPU alumni share their career paths, challenges, and advice. Q&A session followed by networking. Covers diverse fields: tech, business, research, and entrepreneurship.',
    category: 'Career',
    format: 'Online',
    tags: ['Alumni', 'Mentorship', 'Career Advice', 'Networking'],
  },
  {
    id: 'evt-020',
    title: 'LinkedIn Profile Optimization Session',
    description:
      'Hands-on workshop to optimize your LinkedIn profile for recruiters. Covers headlines, summaries, skills, recommendations, and networking strategies.',
    category: 'Career',
    format: 'Online',
    tags: ['LinkedIn', 'Personal Branding', 'Networking', 'Job Search'],
  },
];

export function getEventsByCategory(category: EventCategory | 'All' | 'All Activities'): CampusEvent[] {
  if (category === 'All' || category === 'All Activities') return sampleEvents;
  return sampleEvents.filter((event) => event.category === category);
}

export function searchEvents(query: string, events: CampusEvent[]): CampusEvent[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return events;

  return events.filter((event) => {
    const searchableText = [
      event.title,
      event.description,
      event.category,
      ...event.tags,
    ].join(' ').toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getAllCategories(): EventCategory[] {
  return eventCategories;
}

export function getAllFormats(): EventFormat[] {
  return eventFormats;
}