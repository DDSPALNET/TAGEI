export interface ThesisChapter {
  number: number;
  code: string;
  title: string;
  description: string;
  scopeNote: string;
  iconName:
    | 'BarChart3'
    | 'Landmark'
    | 'Globe2'
    | 'GraduationCap'
    | 'Zap'
    | 'HeartPulse'
    | 'Sprout'
    | 'ShieldCheck';
  pdfUrl: string | null;
  status: 'coming-soon' | 'available';
}

export const THESIS_CHAPTERS: ThesisChapter[] = [
  {
    number: 1,
    code: 'Chapter 01',
    title: 'Economic Policy, Public Finance & Regional Development',
    description:
      'Examines macroeconomic coordination, fiscal sustainability, sub-national industrial planning, and evidence-based public finance management for Kwara State.',
    scopeNote:
      'Detailed policy recommendations and empirical models will be published upon final release of Chapter 1.',
    iconName: 'BarChart3',
    pdfUrl: null,
    status: 'coming-soon',
  },
  {
    number: 2,
    code: 'Chapter 02',
    title: 'Traditional Institutions, Cultural Heritage & Community Governance',
    description:
      'Explores institutional partnerships linking palaces, community leadership structures, and formal policy implementation across urban and rural settlements.',
    scopeNote:
      'Detailed policy recommendations and field findings will be published upon final release of Chapter 2.',
    iconName: 'Landmark',
    pdfUrl: null,
    status: 'coming-soon',
  },
  {
    number: 3,
    code: 'Chapter 03',
    title: 'Trade, Port Operations, Revenue & Diaspora Investment',
    description:
      'Addresses regional logistics corridors, internally generated revenue frameworks, commercial competitiveness, and structured diaspora capital mobilization.',
    scopeNote:
      'Detailed policy recommendations and investment frameworks will be published upon final release of Chapter 3.',
    iconName: 'Globe2',
    pdfUrl: null,
    status: 'coming-soon',
  },
  {
    number: 4,
    code: 'Chapter 04',
    title: 'Education, Human Capital & Youth Development',
    description:
      'Focuses on university-industry alignment, foundational learning quality, technical and digital skills pipelines, and youth employment readiness.',
    scopeNote:
      'Detailed policy recommendations and curriculum linkages will be published upon final release of Chapter 4.',
    iconName: 'GraduationCap',
    pdfUrl: null,
    status: 'coming-soon',
  },
  {
    number: 5,
    code: 'Chapter 05',
    title: 'Infrastructure, Energy & Digital Economy',
    description:
      'Evaluates reliable power access, transport connectivity across local government areas, broadband expansion, and digital public infrastructure.',
    scopeNote:
      'Detailed policy recommendations and infrastructure blueprints will be published upon final release of Chapter 5.',
    iconName: 'Zap',
    pdfUrl: null,
    status: 'coming-soon',
  },
  {
    number: 6,
    code: 'Chapter 06',
    title: 'Healthcare and Social Services',
    description:
      'Assesses primary healthcare access, domestic pharmaceutical capacity, social protection systems, and preventative public health delivery.',
    scopeNote:
      'Detailed policy recommendations and health-system models will be published upon final release of Chapter 6.',
    iconName: 'HeartPulse',
    pdfUrl: null,
    status: 'coming-soon',
  },
  {
    number: 7,
    code: 'Chapter 07',
    title: 'Agriculture and Food Security',
    description:
      'Outlines pathways from subsistence cultivation to commercial agro-processing, storage infrastructure, and resilient food systems.',
    scopeNote:
      'Detailed policy recommendations and agro-industrial roadmaps will be published upon final release of Chapter 7.',
    iconName: 'Sprout',
    pdfUrl: null,
    status: 'coming-soon',
  },
  {
    number: 8,
    code: 'Chapter 08',
    title: 'Security, Peace and Governance',
    description:
      'Covers community-anchored peacebuilding, rule of law, institutional accountability, and coordinated security governance for sustainable enterprise.',
    scopeNote:
      'Detailed policy recommendations and governance frameworks will be published upon final release of Chapter 8.',
    iconName: 'ShieldCheck',
    pdfUrl: null,
    status: 'coming-soon',
  },
];
