export interface GoldmineSector {
  id: string;
  order: string;
  title: string;
  summary: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
  iconName: 'Sprout' | 'Gem' | 'Landmark' | 'GraduationCap' | 'HeartPulse';
  chapterRef: string;
}

export const GOLDMINE_SECTORS: GoldmineSector[] = [
  {
    id: 'agriculture-agro-processing',
    order: '01',
    title: 'Agriculture & Agro-processing',
    summary:
      'Transforming fertile farmland into structured value chains, industrial storage, and agro-processing hubs that expand rural employment and state revenue.',
    focusAreas: [
      'Value-chain integration and post-harvest processing',
      'Smallholder cooperative productivity and extension services',
      'Food security and regional export corridors',
    ],
    image: '/src/assets/images/sector_agriculture_kwara_1795193229267.jpg',
    imageAlt: 'Fertile agricultural rows and agro-processing storage sheds in Kwara State',
    iconName: 'Sprout',
    chapterRef: 'Chapter 7',
  },
  {
    id: 'solid-minerals-building-materials',
    order: '02',
    title: 'Solid Minerals & Building Materials',
    summary:
      'Advancing responsible mineral resource mapping, local processing of industrial inputs, and sustainable building materials manufacturing.',
    focusAreas: [
      'Formalized geological mapping and local beneficiation',
      'Building materials manufacturing and industrial parks',
      'Environmental stewardship and community host frameworks',
    ],
    image: '/src/assets/images/sector_minerals_industry_1795193229511.jpg',
    imageAlt: 'Modern limestone and building materials facility surrounded by green savanna hills',
    iconName: 'Gem',
    chapterRef: 'Chapter 1',
  },
  {
    id: 'creative-economy-cultural-tourism',
    order: '03',
    title: 'Creative Economy & Cultural Tourism',
    summary:
      'Positioning Ilorin heritage, traditional craftsmanship, woven textiles, and cultural festivals as high-value engines for enterprise and tourism.',
    focusAreas: [
      'Heritage preservation with traditional institutions',
      'Artisan enterprise scaling and cultural textile value chains',
      'Cultural tourism infrastructure and diaspora engagement',
    ],
    image: '/src/assets/images/sector_creative_heritage_1795193227701.jpg',
    imageAlt: 'Traditional hand-woven Nigerian aso-oke textile loom inside an earthen courtyard',
    iconName: 'Landmark',
    chapterRef: 'Chapter 2',
  },
  {
    id: 'education-technology-skills',
    order: '04',
    title: 'Education, Technology & Skills',
    summary:
      'Aligning tertiary research, technical vocational training, and digital infrastructure to equip Kwara youth for modern industry and governance.',
    focusAreas: [
      'Town-and-gown applied research commercialization',
      'Technical, vocational, and digital workforce readiness',
      'Youth innovation hubs across Kwara senatorial districts',
    ],
    image: '/src/assets/images/sector_education_tech_1795193230431.jpg',
    imageAlt: 'Young Nigerian university researchers and engineers collaborating around blueprints and laptops',
    iconName: 'GraduationCap',
    chapterRef: 'Chapter 4',
  },
  {
    id: 'healthcare-pharmaceuticals',
    order: '05',
    title: 'Healthcare & Pharmaceuticals',
    summary:
      'Strengthening primary healthcare delivery, medical research capacity, and domestic pharmaceutical manufacturing to safeguard human capital.',
    focusAreas: [
      'Primary healthcare systems and clinical workforce retention',
      'Pharmaceutical production and supply chain resilience',
      'Public health data systems and community wellness',
    ],
    image: '/src/assets/images/sector_healthcare_pharma_1795193230476.jpg',
    imageAlt: 'African medical and pharmaceutical researchers working inside a modern laboratory',
    iconName: 'HeartPulse',
    chapterRef: 'Chapter 6',
  },
];
