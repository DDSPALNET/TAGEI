export interface ImpactMetric {
  id: string;
  target: number;
  suffix: string;
  label: string;
  context: string;
}

/**
 * Editable impact figures.
 * Values reflect client-provided program targets/claims pending final verification.
 */
export const IMPACT_STATS: ImpactMetric[] = [
  {
    id: 'lgas',
    target: 16,
    suffix: '',
    label: 'LGAs Engaged',
    context: 'Statewide coverage across all Local Government Areas in Kwara State',
  },
  {
    id: 'researchers',
    target: 100,
    suffix: '+',
    label: 'Researchers & Experts',
    context: 'Network across academia, public policy, and diaspora practitioners',
  },
  {
    id: 'sectors',
    target: 5,
    suffix: '',
    label: 'Goldmine Sectors Mapped',
    context: 'Priority growth pillars anchored in The Kwara Development Thesis',
  },
  {
    id: 'blueprint',
    target: 1,
    suffix: '',
    label: 'Development Blueprint for Kwara',
    context: '10-year integrated roadmap from potential to prosperity',
  },
];
