export type EventCategory =
  | 'Workshops'
  | 'Hackathons'
  | 'Cultural'
  | 'Sports'
  | 'Clubs'
  | 'Career';

export type EventFormat = 'In-person' | 'Online' | 'Hybrid';

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  format?: EventFormat;
  tags: string[];
}