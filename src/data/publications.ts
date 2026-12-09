export interface PublicationDocument {
  id: string;
  title: string;
  category: 'Executive Summary' | 'Full Thesis' | 'Policy Brief';
  description: string;
  releaseNote: string;
  /**
   * Place PDF in /public/documents/ and set e.g. '/documents/kwara-thesis-executive-summary.pdf'
   * Leave null when the official file has not yet been published.
   */
  fileUrl: string | null;
  status: 'available' | 'coming-soon';
}

export const THESIS_DOCUMENTS: PublicationDocument[] = [
  {
    id: 'executive-summary',
    title: 'The Kwara Development Thesis — Executive Summary',
    category: 'Executive Summary',
    description:
      'Concise institutional overview of The Kwara Paradox, the five priority sectors, and the 10-year policy architecture across all eight chapters.',
    releaseNote: 'Awaiting official PDF upload',
    fileUrl: null,
    status: 'coming-soon',
  },
  {
    id: 'full-thesis',
    title: 'The Kwara Development Thesis — Complete Volume',
    category: 'Full Thesis',
    description:
      'Comprehensive 10-year development blueprint spanning economic policy, traditional governance, trade, human capital, infrastructure, health, agriculture, and security.',
    releaseNote: 'Awaiting official PDF upload',
    fileUrl: null,
    status: 'coming-soon',
  },
  {
    id: 'policy-brief-series',
    title: 'TAGEI Sectoral Policy Brief Series',
    category: 'Policy Brief',
    description:
      'Focused policy briefs designed for Kwara State executive agencies, legislators, local government councils, and private-sector partners.',
    releaseNote: 'Available on institutional request / upcoming release',
    fileUrl: null,
    status: 'coming-soon',
  },
];
