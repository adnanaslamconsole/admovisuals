export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'The renders were indistinguishable from photography. Our pre-sales jumped 40% after we updated the marketing materials.',
    author: 'Sarah Chen',
    role: 'Director of Marketing',
    company: 'Meridian Developments',
  },
  {
    id: '2',
    quote: 'They understood our vision immediately. The walkthrough animation became the centerpiece of our investor presentation.',
    author: 'Marcus Webb',
    role: 'Principal Architect',
    company: 'Webb Studio',
  },
  {
    id: '3',
    quote: 'Fast, professional, and the quality is consistently exceptional. They\'ve been our go-to visualization partner for three years.',
    author: 'Elena Vasquez',
    role: 'Creative Director',
    company: 'Atelier V',
  },
  {
    id: '4',
    quote: 'The attention to lighting and material detail sets them apart. Every image tells a story.',
    author: 'James Hartley',
    role: 'Founder',
    company: 'Hartley Real Estate',
  },
];
