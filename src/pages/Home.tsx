import { Link } from 'react-router-dom';
import {
  BookOpen,
  Scale,
  Compass,
  ArrowRight,
  ChevronDown,
  Download,
  Handshake,
  Users,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { GOLDMINE_SECTORS } from '../data/sectors';
import { BOARD_MEMBERS } from '../data/board';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { SectorCard } from '../components/SectorCard';
import { ImpactCounterSection } from '../components/ImpactCounter';
import { BoardCard } from '../components/BoardCard';

const PILLARS = [
  {
    order: '01',
    title: 'RESEARCH',
    icon: BookOpen,
    description:
      "Evidence-based policy papers, economic modeling, and data that diagnose Kwara's real problems.",
  },
  {
    order: '02',
    title: 'POLICY',
    icon: Scale,
    description:
      'Translating research into actionable roadmaps, bills, and executive policies.',
  },
  {
    order: '03',
    title: 'DEVELOPMENT',
    icon: Compass,
    description:
      'Mobilizing people, capital, and institutions to implement solutions across all 16 LGAs.',
  },
];

export default function Home() {
  useDocumentMeta({
    title: 'Bridging Research, Policy, and Community in Kwara State',
    description:
      'TOWN AND GOWN ENGAGEMENT INITIATIVE (TAGEI) bridges academia, government, traditional institutions, and industry to drive data-driven development in Kwara State.',
    path: '/',
  });

  return (
    <div>
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[620px] lg:min-h-[680px] flex items-center bg-[#003800] text-white overflow-hidden">
        <EditorialImage
          src="/src/assets/images/hero_kwara_horizon_1795193228405.jpg"
          alt="Panoramic view of Kwara State agricultural plains and traditional earthen architectural arches at golden hour"
          loading="eager"
          fallbackTitle="Kwara State Development Horizon"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Measured dark green scrim for high contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#002b00]/92 via-[#003800]/82 to-[#002b00]/68"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 w-full">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D4AF37] mb-4">
              TOWN AND GOWN ENGAGEMENT INITIATIVE · Bridging Research, Policy, and Community
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[56px] font-bold leading-[1.12] tracking-tight text-white mb-6">
              Resolving The Kwara Paradox for Prosperity.
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mb-9">
              TOWN AND GOWN ENGAGEMENT INITIATIVE bridges academia, government, traditional
              institutions, and industry to drive data-driven development in Kwara State.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Button to="/thesis#downloads" variant="gold">
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download The Thesis</span>
              </Button>
              <Button to="/get-involved#partner" variant="outline-light">
                <Handshake className="w-4 h-4" aria-hidden="true" />
                <span>Become a Partner</span>
              </Button>
              <Button to="/get-involved#research-associate" variant="outline-light">
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>Join Our Team</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Subtle scroll indicator */}
        <a
          href="#who-we-are"
          aria-label="Scroll to Who We Are section"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1 text-xs text-white/75 hover:text-[#D4AF37] transition-colors"
        >
          <span>Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
        </a>
      </section>

      {/* SECTION 2: WHO WE ARE */}
      <section id="who-we-are" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
              Who We Are
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] mb-5">
              Bridging Town and Gown for Development
            </h2>
            <div className="space-y-4 text-base text-[#666666] leading-relaxed">
              <p>
                For decades, research stayed in the classroom. Policy was made without data.
                Communities were left out.
              </p>
              <p className="font-semibold text-[#222222]">
                TOWN AND GOWN ENGAGEMENT INITIATIVE – TAGEI exists to fix that.
              </p>
              <p>
                We are a non-partisan think tank and policy platform mobilizing the best minds
                from academia, government, traditional institutions, industry, and the diaspora
                to design and implement a prosperous future for Kwara State.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group p-7 bg-[#F7F9F6] border border-neutral-200 rounded-sm hover:border-[#006400] hover:bg-white transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-11 h-11 rounded-sm bg-white border border-neutral-200 flex items-center justify-center text-[#006400] group-hover:bg-[#006400] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#666666] tabular-nums">
                      {pillar.order}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold tracking-wide text-[#222222] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE KWARA PARADOX */}
      <section className="py-16 lg:py-24 bg-[#F7F9F6] border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
                The Kwara Paradox
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] mb-5">
                Rich in Resources. Low in Outcomes.
              </h2>
              <div className="space-y-4 text-base text-[#666666] leading-relaxed mb-8">
                <p>
                  Kwara has fertile land, cultural heritage, solid minerals, and a youthful
                  population. Yet the state faces significant challenges in employment,
                  internally generated revenue, and industrialization.
                </p>
                <p className="font-semibold text-[#222222]">This is The Kwara Paradox.</p>
                <p>
                  TAGEI was created to resolve it through The Kwara Development Thesis – a
                  10-year blueprint for jobs, revenue, and prosperity.
                </p>
              </div>
              <div>
                <Button to="/thesis#downloads" variant="primary">
                  <span>Read The Executive Summary</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] border border-neutral-200 rounded-sm overflow-hidden bg-white">
                <EditorialImage
                  src="/src/assets/images/work_policy_research_desk_1795193228839.jpg"
                  alt="Bound economic transformation monograph and regional development blueprints on a research desk"
                  fallbackTitle="The Kwara Development Thesis"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE KWARA DEVELOPMENT THESIS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
                The Kwara Development Thesis
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] mb-3">
                One Thesis. One Kwara. One Future.
              </h2>
              <p className="text-base text-[#666666]">
                A comprehensive development agenda built with experts, traditional rulers, and
                communities.
              </p>
            </div>
            <Button to="/thesis#chapters" variant="outline">
              <span>Explore All Chapters</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GOLDMINE_SECTORS.map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}

            {/* Sixth editorial tile directing to the 8 Policy Chapters */}
            <div className="flex flex-col justify-between p-7 bg-[#006400] text-white rounded-sm">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37] mb-3">
                  Complete Framework
                </p>
                <h3 className="font-heading text-2xl font-bold mb-3">
                  Eight Policy Chapters for a 10-Year Horizon
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Explore how economic policy, traditional governance, trade, human capital,
                  infrastructure, healthcare, agriculture, and security fit together inside
                  The Kwara Development Thesis.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/15">
                <Link
                  to="/thesis#chapters"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37] hover:text-white transition-colors"
                >
                  <span>Explore All 8 Chapters</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: IMPACT COUNTERS */}
      <ImpactCounterSection />

      {/* SECTION 6: BOARD OF TRUSTEES */}
      <section className="py-16 lg:py-24 bg-[#F7F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
                Board of Trustees
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] mb-3">
                Leadership Driving Our Vision
              </h2>
              <p className="text-base text-[#666666]">
                Meet the leaders guiding TAGEI's mission to transform research into policy and
                policy into development.
              </p>
            </div>
            <Button to="/about#board" variant="outline">
              <span>Meet The Full Board</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BOARD_MEMBERS.map((member) => (
              <BoardCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: JOIN US CTA */}
      <section className="py-16 lg:py-20 bg-[#006400] text-white border-t border-[#004b00]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37] mb-3">
            Collective Action
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Join Us to Build Kwara.
          </h2>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto mb-8 leading-relaxed">
            Whether you are in academia, government, business, or the diaspora, there is a
            role for you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Button to="/get-involved#partner" variant="gold">
              <span>Partner With Us</span>
            </Button>
            <Button to="/get-involved#research-associate" variant="outline-light">
              <span>Become a Research Associate</span>
            </Button>
            <Button to="/get-involved#donate" variant="outline-light">
              <span>Donate</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
