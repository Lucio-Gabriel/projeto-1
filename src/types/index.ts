export type NavLink = {
  label: string;
  href: string;
};

export type ServiceId = 'grooming' | 'vet' | 'hotel' | 'shop';

export type Service = {
  id: ServiceId;
  icon: string;
  title: string;
  description: string;
};

export type Testimonial = {
  id: number;
  authorName: string;
  petName: string;
  petType: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
};
