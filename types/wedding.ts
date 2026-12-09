export interface StoryPage {
  title: string;
  illustration: string;
  text: string;
}

export interface Person {
  name: string;
  father: string;
  mother: string;
  grandparent?: string;
  photo: string;
  description: string;
}

export interface EventTheme {
  primary: string;
  secondary: string;
  background: string;
  accentText: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  tagline: string;
  date: string;
  time: string;
  venue: string;
  theme: EventTheme;
  wardrobe?: {
    bride: string;
    groom: string;
    guests: string;
  };
  decor: string[];
  particle: string;
  description: string;
}

export interface ScheduleItem {
  title: string;
  time: string;
  venue: string;
  dressCode: string;
  notes: string;
}

export interface Album {
  name: string;
  cover: string;
}

export interface WeddingData {
  meta: {
    title: string;
    description: string;
    initials: string;
    hashtag: string;
  };
  couple: {
    groomFirstName: string;
    groomLastName: string;
    brideFirstName: string;
    brideLastName: string;
    weddingDateISO: string;
    weddingDateDisplay: string;
    location: string;
    heroLine1: string;
    heroQuote: string;
  };
  opening: {
    ambientLabel: string;
    envelopeCardScript: string;
    envelopeCardDate: string;
    buttonLabel: string;
  };
  music: { enabled?: boolean; src: string; label: string };
  story: { eyebrow: string; heading: string; pages: StoryPage[] };
  groom: Person;
  bride: Person;
  transition: { lines: string[] };
  coupleSection: { heading: string; subheading: string };
  events: WeddingEvent[];
  timeline: { heading: string; items: { label: string; period: string }[] };
  schedules: { bride: ScheduleItem[]; groom: ScheduleItem[] };
  gallery: { heading: string; albums: Album[] };
  venue: {
    name: string;
    address: string;
    mapEmbedUrl: string;
    nearbyHotels: string[];
    parkingInfo: string;
    airport: string;
    railway: string;
  };
  rsvp: { heading: string; subheading: string; fields: string[] };
  thankYou: { heading: string; subheading: string };
}
