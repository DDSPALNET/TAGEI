import {
  FileSpreadsheet,
  Landmark,
  Globe2,
  Award,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { EditorialImage } from '../components/EditorialImage';
import { Button } from '../components/Button';

const PROGRAMS = [
  {
    id: 'policy-research',
    order: '01',
    title: 'POLICY RESEARCH & BRIEFS',
    description:
      'Producing data reports, economic models, research papers, and policy recommendations to support informed decision-making.',
    details:
      'Our research desks synthesize local field realities across Kwara’s 16 LGAs with empirical economic modeling, translating complex findings into clear executive memos and legislative briefs.',
    icon: FileSpreadsheet,
    image: '/src/assets/images/work_policy_research_desk_1795193228839.jpg',
    imageAlt: 'Policy research briefs and regional economic planning drafts on a wooden desk',
    ctaLabel: 'Explore The Thesis',
    ctaTo: '/thesis',
  },
  {
    id: 'town-and-gown',
    order: '02',
    title: 'TOWN AND GOWN ENGAGEMENTS',
    description:
      'Organizing conferences, town halls, policy dialogues, and consultations involving academia, traditional rulers, government, and communities.',
    details:
      'We create structured non-partisan platforms where university researchers, traditional palaces, legislators, civil society, and trade associations co-design practical local solutions.',
    icon: Landmark,
    image: '/src/assets/images/work_town_gown_forum_1795193228359.jpg',
    imageAlt: 'Multi-stakeholder policy dialogue uniting scholars and community elders',
    ctaLabel: 'Host or Join a Dialogue',
    ctaTo: '/contact',
  },
  {
    id: 'diaspora-investment',
    order: '03',
    title: 'DIASPORA & INVESTMENT MOBILIZATION',
    description:
      'Connecting Kwara indigenes abroad with strategic development opportunities, partnerships, and investment initiatives.',
    details:
      'By mapping bankable value chains across Kwara’s five priority sectors, TAGEI helps diaspora professionals and institutional investors channel expertise and patient capital into real-sector projects.',
    icon: Globe2,
    image: '/src/assets/images/sector_minerals_industry_1795193229511.jpg',
    imageAlt: 'Industrial facility and resource infrastructure surrounded by Kwara hills',
    ctaLabel: 'Explore Partnership',
    ctaTo: '/get-involved#partner',
  },
  {
    id: 'capacity-building',
    order: '04',
    title: 'CAPACITY BUILDING',
    description:
      'Training civil servants, young people, and SMEs in policy, data, governance, leadership, and institutional development.',
    details:
      'Strengthening execution capacity inside public institutions, community organizations, and emerging enterprises ensures sound policy designs translate into lasting public outcomes.',
    icon: Award,
    image: '/src/assets/images/sector_education_tech_1795193230431.jpg',
    imageAlt: 'Young Nigerian professionals and researchers collaborating in a sunlit workshop',
    ctaLabel: 'Join Our Network',
    ctaTo: '/get-involved#research-associate',
  },
];

const IMPACT_PIPELINE = [
  {
    step: '01',
    title: 'Research',
    summary: 'Empirical diagnostics, sector mapping, and economic modeling anchored in local data.',
  },
  {
    step: '02',
    title: 'Policy',
    summary: 'Actionable policy briefs, regulatory proposals, and structured implementation roadmaps.',
  },
  {
    step: '03',
    title: 'Collaboration',
    summary: 'Alignment across academia, government, traditional palaces, industry, and diaspora.',
  },
  {
    step: '04',
    title: 'Development',
    summary: 'Job creation, stronger institutions, higher revenue, and measurable community prosperity.',
  },
];

export default function OurWork() {
  useDocumentMeta({
    title: 'What We Do – Policy Research, Dialogues & Capacity Building',
    description:
      'Explore TAGEI core programs: Policy Research & Briefs, Town and Gown Engagements, Diaspora & Investment Mobilization, and Capacity Building.',
    path: '/our-work',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#004b00] text-white py-16 lg:py-20 border-b border-[#003800]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37] mb-3">
            Our Work
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white mb-5">
            What We Do
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            TAGEI transforms research and expertise into practical development solutions through
            policy engagement, institutional collaboration, and community action.
          </p>
        </div>
      </section>

      {/* Four Alternating Service Sections */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
          {PROGRAMS.map((program, idx) => {
            const Icon = program.icon;
            const imageFirst = idx % 2 === 1;

            return (
              <div
                key={program.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                <div
                  className={`lg:col-span-6 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="h-full min-h-[280px] aspect-[4/3] lg:aspect-auto border border-neutral-200 rounded-sm overflow-hidden bg-[#F7F9F6]">
                    <EditorialImage
                      src={program.image}
                      alt={program.imageAlt}
                      fallbackTitle={program.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 flex flex-col justify-center ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-10 h-10 bg-[#F7F9F6] border border-neutral-200 rounded-sm flex items-center justify-center text-[#006400]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#666666] tabular-nums">
                      Program {program.order}
                    </span>
                  </div>

                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222222] mb-4">
                    {program.title}
                  </h2>

                  <p className="text-base font-medium text-[#222222] leading-relaxed mb-3">
                    {program.description}
                  </p>
                  <p className="text-sm sm:text-base text-[#666666] leading-relaxed mb-7">
                    {program.details}
                  </p>

                  <div>
                    <Button to={program.ctaTo} variant="primary">
                      <span>{program.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* From Research to Real-World Impact */}
      <section className="py-16 lg:py-24 bg-[#F7F9F6] border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
              Theory of Change
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] mb-3">
              From Research to Real-World Impact
            </h2>
            <p className="text-base text-[#666666]">
              How evidence moves from academic inquiry to measurable transformation across
              Kwara State.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {IMPACT_PIPELINE.map((item, idx) => (
              <div
                key={item.step}
                className="relative p-6 bg-white border border-neutral-200 rounded-sm flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-[#006400] tabular-nums">
                    Stage {item.step}
                  </span>
                  {idx < IMPACT_PIPELINE.length - 1 && (
                    <ChevronRight
                      className="w-4 h-4 text-[#D4AF37] hidden lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="font-heading text-xl font-bold text-[#222222] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#666666] leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
