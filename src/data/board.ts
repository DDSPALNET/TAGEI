export interface BoardMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string | null;
  linkedinUrl: string | null;
  isPlaceholder: boolean;
}

/**
 * Editable Board of Trustees & Leadership roster.
 * Never add unverified names, photos, or credentials. Replace placeholders once confirmed.
 */
export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'salihu-ayinde-mosadi',
    name: 'Dr. Salihu Ayinde Mosadi',
    role: 'Project Lead & Lead Researcher',
    bio: 'Political Economist, Policy Analyst, and Convener of The Kwara Development Thesis.',
    photoUrl: null, // Place portrait in /public/images/ and update path when supplied
    linkedinUrl: null,
    isPlaceholder: false,
  },
  {
    id: 'trustee-seat-02',
    name: 'Board Trustee — Academia & Research',
    role: 'Trustee Seat (Pending Publication)',
    bio: 'Editable profile slot reserved for an appointed academic leader on the TAGEI Board of Trustees. Update src/data/board.ts once finalized.',
    photoUrl: null,
    linkedinUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'trustee-seat-03',
    name: 'Board Trustee — Traditional & Civic Institutions',
    role: 'Trustee Seat (Pending Publication)',
    bio: 'Editable profile slot reserved for a traditional institution and community governance representative. Update src/data/board.ts once finalized.',
    photoUrl: null,
    linkedinUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'trustee-seat-04',
    name: 'Board Trustee — Industry & Diaspora Capital',
    role: 'Trustee Seat (Pending Publication)',
    bio: 'Editable profile slot reserved for an industry or diaspora investment trustee. Update src/data/board.ts once finalized.',
    photoUrl: null,
    linkedinUrl: null,
    isPlaceholder: true,
  },
];
