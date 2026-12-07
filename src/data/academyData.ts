export interface TrainingPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
  whatsappTopic: string;
}

export type GalleryCategory =
  | 'all'
  | 'training'
  | 'demonstrations'
  | 'competitions'
  | 'activities';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  title: string;
  caption: string;
  imageSrc?: string;
  imageAlt: string;
  imageClassName?: string;
  visualType: 'photo' | 'heritage-activity';
}

export const ACADEMY_INFO = {
  fullName: 'Kadalarasan Silambam Sports & Martial Arts Academy',
  shortName: 'Kadalarasan Silambam',
  masterName: 'Master Moorthi',
  phoneDisplay: '9840161381',
  phoneHref: 'tel:+919840161381',
  whatsappBaseUrl: 'https://wa.me/919840161381',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kadalarasan+Silambam',
  locationLabel: 'Kadalarasan Silambam, Google Maps',
  yearsOperating: '5 Years',
  masterExperience: 'Nearly 30 Years',
  internationalTitles: '3× International Champion',
} as const;

export const ACADEMY_ASSETS = {
  crest: '/assets/aistudio/WhatsApp_Image_2026-11-09_at_4.51.43_PM__1__82548d8d.jpeg',
  masterPortrait:
    '/assets/aistudio/WhatsApp_Image_2026-11-09_at_4.29.38_PM_a13c258c.jpeg',
  galleryBalance:
    '/assets/aistudio/WhatsApp_Image_2026-11-09_at_4.51.42_PM_76893a47.jpeg',
  galleryCollage:
    '/assets/aistudio/WhatsApp_Image_2026-11-09_at_4.51.43_PM_567f7e49.jpeg',
  galleryLeap:
    '/assets/aistudio/WhatsApp_Image_2026-11-09_at_4.51.42_PM__1__46b430d6.jpeg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${ACADEMY_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const TRAINING_PILLARS: TrainingPillar[] = [
  {
    id: 'foundations',
    index: '01',
    title: 'Traditional Stances & Footwork',
    subtitle: 'Foundational Silambam Movement',
    description:
      'Every student begins with balanced posture, grounded footwork, and controlled bamboo staff grip—building coordination and respect for traditional Indian Silambam.',
    focusPoints: [
      'Grounded martial arts stances and directional footwork',
      'Proper bamboo staff handling, balance, and grip control',
      'Step-by-step progression paced for beginners and youth',
    ],
    whatsappTopic: 'Traditional Silambam Stances and Beginner Training',
  },
  {
    id: 'techniques',
    index: '02',
    title: 'Silambam Staff Techniques & Forms',
    subtitle: 'Classical Weapon Precision',
    description:
      'Structured instruction in classical Silambam staff rotations, defensive blocks, and flowing sequence patterns taught in accordance with authentic lineage.',
    focusPoints: [
      'Rhythmic staff spins, strikes, and defensive guards',
      'Fluid transition patterns combining agility and speed',
      'Direct posture and form corrections from Master Moorthi',
    ],
    whatsappTopic: 'Silambam Staff Techniques and Forms Training',
  },
  {
    id: 'conditioning',
    index: '03',
    title: 'Physical Conditioning & Discipline',
    subtitle: 'Strength, Agility & Focus',
    description:
      'Silambam develops whole-body endurance alongside mental composure. Regular sessions cultivate stamina, flexibility, sharp reflexes, and self-discipline.',
    focusPoints: [
      'Warm-up mobility, stamina, and core stability routines',
      'Hand-eye coordination and reflexive responsiveness',
      'Respect, patience, and focused martial arts etiquette',
    ],
    whatsappTopic: 'Martial Arts Conditioning and Regular Classes',
  },
  {
    id: 'competition',
    index: '04',
    title: 'Demonstration & Competition Readiness',
    subtitle: 'Championship-Guided Coaching',
    description:
      'Guided by a three-time International Silambam Champion, dedicated learners refine timing, presentation, and technical precision for demonstrations and tournaments.',
    focusPoints: [
      'Performance clarity and synchronized form presentation',
      'Technical refinement shaped by international competition experience',
      'Confidence building for academy demonstrations and sports events',
    ],
    whatsappTopic: 'Demonstration and Competition Silambam Training',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'training-1',
    category: 'training',
    categoryLabel: 'Training Sessions',
    title: 'Balance & Single-Staff Stance',
    caption:
      'Outdoor beach balance and bamboo staff alignment showcasing flexibility, poise, and core control.',
    imageSrc: ACADEMY_ASSETS.galleryBalance,
    imageAlt:
      'Silambam martial artist holding a bamboo staff in a one-legged balance stance by the sea',
    imageClassName: 'object-cover object-center',
    visualType: 'photo',
  },
  {
    id: 'training-2',
    category: 'training',
    categoryLabel: 'Training Sessions',
    title: 'Dynamic Aerial Staff Strike',
    caption:
      'Explosive mid-air footwork paired with focused bamboo staff technique and timing.',
    imageSrc: ACADEMY_ASSETS.galleryLeap,
    imageAlt:
      'Silambam practitioner executing a mid-air jump with a bamboo staff on the beach',
    imageClassName: 'object-cover object-[center_22%]',
    visualType: 'photo',
  },
  {
    id: 'demonstrations-1',
    category: 'demonstrations',
    categoryLabel: 'Demonstrations',
    title: 'Silambam Forms & Outdoor Displays',
    caption:
      'Highlights of classical Silambam stances, twin-staff patterns, and athletic demonstrations across natural settings.',
    imageSrc: ACADEMY_ASSETS.galleryCollage,
    imageAlt:
      'Collage of traditional Silambam stances, high kicks, and twin-staff demonstrations',
    imageClassName: 'object-contain bg-[#0B1B3B]',
    visualType: 'photo',
  },
  {
    id: 'competitions-1',
    category: 'competitions',
    categoryLabel: 'Competitions',
    title: 'International Championship Standard',
    caption:
      'Celebrating the competitive discipline behind Master Moorthi’s three international Silambam championship titles.',
    imageAlt:
      'Placeholder for Kadalarasan Silambam competition photography',
    visualType: 'photo',
  },
  {
    id: 'activities-1',
    category: 'activities',
    categoryLabel: 'Academy Activities',
    title: 'Guidance by Master Moorthi',
    caption:
      'Nearly 30 years of martial arts experience shaping disciplined instruction across five years of academy operation.',
    imageSrc: ACADEMY_ASSETS.masterPortrait,
    imageAlt:
      'Master Moorthi performing an athletic high kick with twin Silambam bamboo staves',
    imageClassName: 'object-cover object-center scale-[1.08]',
    visualType: 'photo',
  },
  {
    id: 'activities-2',
    category: 'activities',
    categoryLabel: 'Academy Activities',
    title: 'Kadalarasan Heritage & Academy Crest',
    caption:
      'Five years dedicated to preserving and passing on traditional Indian Silambam to the next generation.',
    imageSrc: ACADEMY_ASSETS.crest,
    imageAlt:
      'Official navy blue and gold crest of Kadalarasan Silambam Sports and Martial Arts Academy',
    visualType: 'heritage-activity',
  },
];
