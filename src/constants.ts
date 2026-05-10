import { Service, Project, TeamMember, Testimonial, PricingPlan } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Web Development',
    description: 'High-performance, scalable web applications built with the latest technologies.',
    icon: 'Code2',
  },
  {
    id: '2',
    title: 'App Development',
    description: 'Native and cross-platform mobile solutions for seamless user experiences.',
    icon: 'Smartphone',
  },
  {
    id: '3',
    title: 'UI/UX Design',
    description: 'User-centric designs that combine aesthetics with intuitive functionality.',
    icon: 'Palette',
  },
  {
    id: '4',
    title: 'SEO Optimization',
    description: 'Strategic search engine optimization to boost your online visibility and rankings.',
    icon: 'Search',
  },
  {
    id: '5',
    title: 'Social Media Marketing',
    description: 'Engaging social media campaigns that connect your brand with the right audience.',
    icon: 'Share2',
  },
  {
    id: '6',
    title: 'Branding',
    description: 'Bold brand identities that tell your story and leave a lasting impression.',
    icon: 'Rocket',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Crypto Dashboard',
    category: 'Web',
    image: 'https://picsum.photos/seed/crypto/800/600',
    link: '#',
  },
  {
    id: '2',
    title: 'Fitness App',
    category: 'Mobile',
    image: 'https://picsum.photos/seed/fitness/800/600',
    link: '#',
  },
  {
    id: '3',
    title: 'Branding Project X',
    category: 'Branding',
    image: 'https://picsum.photos/seed/brand/800/600',
    link: '#',
  },
  {
    id: '4',
    title: 'SaaS Platform',
    category: 'Web',
    image: 'https://picsum.photos/seed/saas/800/600',
    link: '#',
  },
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    role: 'Lead Developer',
    image: 'https://picsum.photos/seed/alex/400/400',
    socials: { twitter: '#', linkedin: '#', github: '#' },
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Creative Director',
    image: 'https://picsum.photos/seed/sarah/400/400',
    socials: { twitter: '#', linkedin: '#' },
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    role: 'UX Architect',
    image: 'https://picsum.photos/seed/marcus/400/400',
    socials: { linkedin: '#', github: '#' },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'James Wilson',
    company: 'TechFlow',
    text: 'Working with this agency was a game-changer. They transformed our vision into a stunning reality.',
    rating: 5,
    image: 'https://picsum.photos/seed/james/200/200',
  },
  {
    id: '2',
    name: 'Elena Rodriguez',
    company: 'VibeStyle',
    text: 'The attention to detail and creative prowess is unmatched. Highly recommended!',
    rating: 5,
    image: 'https://picsum.photos/seed/elena/200/200',
  },
];

export const PRICING: PricingPlan[] = [
  {
    id: '1',
    name: 'Starter',
    price: '$999',
    features: ['Basic Website', 'SEO Setup', '1 Month Support'],
  },
  {
    id: '2',
    name: 'Professional',
    price: '$2499',
    features: ['Full Web App', 'Custom Design', 'Advanced SEO', 'Social Media Pack', '3 Months Support'],
    recommended: true,
  },
  {
    id: '3',
    name: 'Enterprise',
    price: 'Custom',
    features: ['Scale Architecture', '24/7 Support', 'Dedicated Manager', 'Branding Strategy'],
  },
];
