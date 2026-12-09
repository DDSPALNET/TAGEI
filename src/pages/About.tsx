import {
  Database,
  ShieldCheck,
  Users,
  Target,
  Handshake,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { BOARD_MEMBERS } from '../data/board';
import { Button } from '../components/Button';
import { BoardCard } from '../components/BoardCard';
import { EditorialImage } from '../components/EditorialImage';

const CORE_VALUES = [
  {
    number: '01',
    title: 'EVIDENCE',
    statement: 'We lead with data.',
    detail:
      'Every policy roadmap, legislative memorandum, and sector brief is grounded in empirical inquiry and rigorous economic analysis.',
    icon: Database,
  },
  {
    number: '02',
    title: 'INTEGRITY',
    statement: 'We serve in the public interest.',
    detail:
      'TAGEI operates as a non-partisan institution committed to transparent research, intellectual honesty, and public accountability.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'INCLUSIVITY',
    statement: 'No community is left behind.',
    detail:
      'Our policy consultations span all 16 Local Government Areas, uniting urban centers, rural communities, youth, and traditional palaces.',
    icon: Users,
  },
  {
    number: '04',
    title: 'IMPACT',
    statement: 'We measure what matters.',
    detail:
      'We focus on measurable institutional outcomes—jobs, internally generated revenue, enterprise productivity, and human development.',
    icon: Target,
  },
  {
    number: '05',
    title: 'COLLABORATION',
    statement: 'Town + Gown = Progress.',
    detail:
      'Lasting transformation emerges when academic knowledge aligns with governance leadership, traditional legitimacy, and industry capital.',
    icon: Handshake,
  },
];

export default function About() {
  useDocumentMeta({
    title: 'About TAGEI – Our Story, Mission & Leadership',
    description:
      'Learn about TOWN AND GOWN ENGAGEMENT INITIATIVE (TAGEI), founded in 2026 to connect research, policy, and community action in Kwara State.',
    path: '/about',
  });

  const leadResearcher = BOARD_MEMBERS[0];

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#004b00] text-white py-16 lg:py-20 border-b border-[#003800]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37] mb-3">
            Institutional Overview
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white mb-5 max-w-3xl">
            About TAGEI
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            TOWN AND GOWN ENGAGEMENT INITIATIVE is a non-partisan policy and development think
            tank working to connect research, policy, and community action in Kwara State.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
                Our Story
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222] mb-5">
                Kwara deserves better.
              </h2>
              <div className="space-y-4 text-base text-[#666666] leading-relaxed">
                <p>
                  For too long, the gap between research and government has cost us jobs and
                  progress.
                </p>
                <p className="text-[#222222] font-medium">
                  TAGEI was founded in 2026 to close that gap. We bring professors to the
                  palace, data to the chamber, and capital to the community.
                </p>
                <p>
                  We believe sustainable development happens when knowledge, leadership,
                  institutions, and communities work together.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] border border-neutral-200 rounded-sm overflow-hidden bg-[#F7F9F6]">
                <EditorialImage
                  src="/src/assets/images/work_town_gown_forum_1795193228359.jpg"
                  alt="Scholars, traditional elders, and civic leaders seated in policy dialogue"
                  fallbackTitle="Town and Gown Collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-20 bg-[#F7F9F6] border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 border border-neutral-200 rounded-sm">
              <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-3">
                Our Vision
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#222222] leading-snug">
                A prosperous Kwara State where evidence drives policy and policy delivers
                development.
              </h2>
            </div>

            <div className="bg-white p-8 border border-neutral-200 rounded-sm">
              <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-3">
                Our Mission
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#222222] leading-snug">
                To mobilize expertise from town and gown to design, advocate, and implement
                The Kwara Development Thesis.
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
              Institutional Principles
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222]">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="p-6 bg-[#F7F9F6] border border-neutral-200 rounded-sm flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 bg-white border border-neutral-200 rounded-sm flex items-center justify-center text-[#006400]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#666666] tabular-nums">
                      {val.number}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#006400] mb-1">
                    {val.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#222222] mb-2">{val.statement}</p>
                  <p className="text-xs text-[#666666] leading-relaxed flex-1">
                    {val.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Leadership */}
      <section className="py-16 lg:py-20 bg-[#F7F9F6] border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
              Leadership
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222]">
              Project Lead & Convener
            </h2>
          </div>

          <div className="bg-white border border-neutral-200 rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-4 bg-[#F7F9F6] border-b md:border-b-0 md:border-r border-neutral-200 flex flex-col items-center justify-center p-8 text-center min-h-[260px]">
              {leadResearcher.photoUrl ? (
                <EditorialImage
                  src={leadResearcher.photoUrl}
                  alt={leadResearcher.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <div className="w-24 h-24 rounded-full bg-white border border-neutral-200 flex items-center justify-center mb-4">
                    <UserCheck className="w-10 h-10 text-[#006400]" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-mono text-[#666666]">
                    Official Portrait Placeholder
                  </p>
                  <p className="text-[11px] text-[#666666] mt-1">
                    Configurable in src/data/board.ts
                  </p>
                </>
              )}
            </div>
            <div className="md:col-span-8 p-8 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#006400] mb-2">
                {leadResearcher.role}
              </p>
              <h3 className="font-heading text-2xl font-bold text-[#222222] mb-3">
                {leadResearcher.name}
              </h3>
              <p className="text-base text-[#222222] font-medium mb-4">
                {leadResearcher.bio}
              </p>
              <p className="text-sm text-[#666666] leading-relaxed">
                Dr. Salihu Ayinde Mosadi leads TAGEI’s institutional research coordination and
                convening of The Kwara Development Thesis, working with scholars, civic
                leaders, traditional institutions, and diaspora professionals to advance
                evidence-based development across Kwara State. Additional biographical
                credentials and publications can be added directly in{' '}
                <code className="font-mono text-xs bg-[#F7F9F6] px-1.5 py-0.5 rounded">
                  src/data/board.ts
                </code>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Board of Trustees */}
      <section id="board" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
                Governance
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222] mb-3">
                Board of Trustees
              </h2>
              <p className="text-sm sm:text-base text-[#666666]">
                Profiles for additional trustees are structured below as editable placeholders
                until verified biographies and portraits are approved for publication.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {BOARD_MEMBERS.map((member) => (
              <BoardCard key={member.id} member={member} />
            ))}
          </div>

          {/* Institutional Engagement CTA */}
          <div className="bg-[#006400] text-white p-8 sm:p-10 rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="font-heading text-2xl font-bold text-white mb-2">
                Engage With TAGEI’s Institutional Mission
              </h3>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                Qualified researchers, traditional institutions, development partners, and
                industry leaders are invited to collaborate on The Kwara Development Thesis.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button to="/get-involved#partner" variant="gold">
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/get-involved#research-associate" variant="outline-light">
                <span>Join Research Network</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
