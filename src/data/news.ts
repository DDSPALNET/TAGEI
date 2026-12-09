export type NewsCategory =
  | 'Press Releases'
  | 'Policy Briefs'
  | 'Op-Eds'
  | 'Event Reports';

export interface NewsArticle {
  slug: string;
  title: string;
  category: NewsCategory;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
  featured?: boolean;
  body: string[];
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: 'Town Halls' | 'Research & Policy' | 'Community & Heritage' | 'Industrial & Sector Visits';
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
}

/**
 * Structured local CMS array for News, Insights & Publications.
 * Initial items are clearly labelled editorial templates awaiting verified TAGEI releases.
 */
export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'introducing-town-and-gown-engagement-initiative-kwara-2026',
    title: 'Introducing TAGEI: Bridging Research, Policy, and Community in Kwara State',
    category: 'Press Releases',
    date: 'Founding Statement · 2026',
    readTime: '3 min read',
    author: 'TAGEI Communications Desk',
    excerpt:
      'Founded in 2026, TOWN AND GOWN ENGAGEMENT INITIATIVE connects academia, government, traditional institutions, industry, and the diaspora around evidence-based development.',
    image: '/src/assets/images/work_town_gown_forum_1795193228359.jpg',
    imageAlt: 'Policy symposium and town hall discussion uniting scholars and community elders',
    isPlaceholder: false,
    featured: true,
    body: [
      'For decades, research stayed in the classroom, policy was made without sufficient empirical data, and local communities were frequently left outside formal policy design.',
      'TOWN AND GOWN ENGAGEMENT INITIATIVE (TAGEI) was established in 2026 to bridge that structural divide across Kwara State, Nigeria.',
      'Working across all 16 Local Government Areas, TAGEI brings professors to the palace, rigorous economic modeling to legislative and executive chambers, and structured capital to community enterprise.',
      'Central to this work is The Kwara Development Thesis — a 10-year non-partisan blueprint mapping five priority sectors across eight thematic policy chapters.',
    ],
  },
  {
    slug: 'the-kwara-paradox-framework-overview',
    title: 'Editorial Template: Framing The Kwara Paradox Across Five Priority Sectors',
    category: 'Policy Briefs',
    date: 'Template · Replace on Publication',
    readTime: '4 min read',
    author: 'Editorial Placeholder (Update Author)',
    excerpt:
      'Placeholder brief outlining how TAGEI structures policy diagnostics across agriculture, solid minerals, creative heritage, education technology, and healthcare.',
    image: '/src/assets/images/work_policy_research_desk_1795193228839.jpg',
    imageAlt: 'Bound development monograph and architectural planning drafts on a research desk',
    isPlaceholder: true,
    body: [
      'NOTE: This entry is an editorial layout placeholder stored in src/data/news.ts. Replace this copy with the official published TAGEI policy brief once released.',
      'Kwara State possesses fertile agricultural land, rich cultural heritage, diverse solid mineral deposits, and an energetic young population. Yet translating natural and human endowments into employment, internally generated revenue, and industrial output remains an urgent policy challenge.',
      'Through The Kwara Development Thesis, TAGEI convenes subject-matter researchers and institutional stakeholders to evaluate actionable interventions in Agriculture & Agro-processing, Solid Minerals & Building Materials, Creative Economy & Cultural Tourism, Education, Technology & Skills, and Healthcare & Pharmaceuticals.',
    ],
  },
  {
    slug: 'town-and-gown-dialogue-protocol-placeholder',
    title: 'Editorial Template: Structuring Traditional Institution & Academic Consultations',
    category: 'Op-Eds',
    date: 'Template · Replace on Publication',
    readTime: '4 min read',
    author: 'Editorial Placeholder (Update Author)',
    excerpt:
      'Placeholder commentary illustrating how TAGEI integrates community governance perspectives alongside university research.',
    image: '/src/assets/images/sector_creative_heritage_1795193227701.jpg',
    imageAlt: 'Traditional hand-woven textile loom in an Ilorin architectural courtyard',
    isPlaceholder: true,
    body: [
      'NOTE: This entry is an editorial layout placeholder stored in src/data/news.ts. Replace with an approved op-ed before public announcement.',
      'Sustainable sub-national policy requires both technical rigour and deep local legitimacy. When economic proposals overlook local social structures, implementation stalls.',
      'TAGEI’s town-and-gown model pairs empirical researchers with traditional leaders, trade guilds, and community associations so policy recommendations reflect ground realities across Kwara’s communities.',
    ],
  },
  {
    slug: 'stakeholder-consultation-report-placeholder',
    title: 'Editorial Template: Regional Stakeholder Consultation Summary Format',
    category: 'Event Reports',
    date: 'Template · Replace on Publication',
    readTime: '3 min read',
    author: 'Editorial Placeholder (Update Author)',
    excerpt:
      'Placeholder report structure ready to document future TAGEI town halls, research roundtables, and diaspora investment briefings.',
    image: '/src/assets/images/sector_education_tech_1795193230431.jpg',
    imageAlt: 'Nigerian university researchers collaborating around laptops and blueprints',
    isPlaceholder: true,
    body: [
      'NOTE: This entry is an editorial layout placeholder stored in src/data/news.ts. Never present placeholder text as a historical event.',
      'When TAGEI hosts consultations, policy workshops, or LGA engagements, structured event summaries can be published directly through this format—documenting participating stakeholder groups, thematic agenda items, and follow-up policy actions.',
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Kwara Development Horizon',
    caption: 'Editorial placeholder visual representing Kwara’s architectural heritage and agricultural plains — replace with verified TAGEI field photography.',
    category: 'Community & Heritage',
    image: '/src/assets/images/hero_kwara_horizon_1795193228405.jpg',
    imageAlt: 'Kwara savanna landscape and traditional earthen architectural arches at golden hour',
    isPlaceholder: true,
  },
  {
    id: 'gal-2',
    title: 'Town & Gown Policy Dialogue',
    caption: 'Editorial placeholder visual illustrating multi-stakeholder policy roundtables — replace with actual TAGEI event photography.',
    category: 'Town Halls',
    image: '/src/assets/images/work_town_gown_forum_1795193228359.jpg',
    imageAlt: 'Scholars, community elders, and civic leaders in a conference hall',
    isPlaceholder: true,
  },
  {
    id: 'gal-3',
    title: 'Research & Policy Drafting',
    caption: 'Editorial placeholder visual for TAGEI research publications and monograph preparation.',
    category: 'Research & Policy',
    image: '/src/assets/images/work_policy_research_desk_1795193228839.jpg',
    imageAlt: 'Economic development monograph and planning drafts on timber desk',
    isPlaceholder: true,
  },
  {
    id: 'gal-4',
    title: 'Agro-Processing & Cooperative Farming',
    caption: 'Editorial placeholder visual for Agriculture & Agro-processing sector field documentation.',
    category: 'Industrial & Sector Visits',
    image: '/src/assets/images/sector_agriculture_kwara_1795193229267.jpg',
    imageAlt: 'Green agricultural cooperative fields and processing sheds',
    isPlaceholder: true,
  },
  {
    id: 'gal-5',
    title: 'Heritage Craft & Creative Economy',
    caption: 'Editorial placeholder visual for traditional weaving and cultural tourism sector documentation.',
    category: 'Community & Heritage',
    image: '/src/assets/images/sector_creative_heritage_1795193227701.jpg',
    imageAlt: 'Artisan weaving on a traditional wooden loom in an Ilorin courtyard',
    isPlaceholder: true,
  },
  {
    id: 'gal-6',
    title: 'Academic Innovation & Skills',
    caption: 'Editorial placeholder visual for Education, Technology & Skills research collaboration.',
    category: 'Research & Policy',
    image: '/src/assets/images/sector_education_tech_1795193230431.jpg',
    imageAlt: 'Young Nigerian researchers collaborating with blueprints and laptops',
    isPlaceholder: true,
  },
];
