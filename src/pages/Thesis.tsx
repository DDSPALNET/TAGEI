import { Download, Clock, FileText, ArrowDown } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { GOLDMINE_SECTORS } from '../data/sectors';
import { THESIS_CHAPTERS } from '../data/chapters';
import { THESIS_DOCUMENTS } from '../data/publications';
import { SectorCard } from '../components/SectorCard';
import { ChapterAccordion } from '../components/Accordion';
import { PolicyBriefRequestForm } from '../components/ApplicationForms';
import { EditorialImage } from '../components/EditorialImage';
import { Button } from '../components/Button';
import { BrowserSubmissionsPanel } from '../components/BrowserSubmissionsPanel';

export default function Thesis() {
  useDocumentMeta({
    title: 'The Kwara Development Thesis – 10-Year Development Blueprint',
    description:
      'Explore The Kwara Development Thesis: five priority sectors, eight policy chapters, and configurable access to TAGEI research publications.',
    path: '/thesis',
  });

  const execSummaryDoc = THESIS_DOCUMENTS.find((d) => d.id === 'executive-summary');
  const fullThesisDoc = THESIS_DOCUMENTS.find((d) => d.id === 'full-thesis');

  return (
    <div>
      {/* Editorial Research Header */}
      <section className="bg-[#003800] text-white py-16 lg:py-24 border-b border-[#004b00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
                Flagship Institutional Research · 10-Year Policy Blueprint
              </p>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white leading-tight mb-5">
                The Kwara Development Thesis
              </h1>
              <p className="text-base sm:text-xl text-white/90 leading-relaxed max-w-2xl mb-8">
                A 10-year, data-driven blueprint to move Kwara from potential to prosperity.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button href="#downloads" variant="gold">
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Access Publications</span>
                </Button>
                <Button href="#chapters" variant="outline-light">
                  <span>Browse 8 Chapters</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] border border-white/20 rounded-sm overflow-hidden">
                <EditorialImage
                  src="/src/assets/images/work_policy_research_desk_1795193228839.jpg"
                  alt="Bound economic monograph and regional planning blueprints"
                  loading="eager"
                  fallbackTitle="The Kwara Development Thesis"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROBLEM: THE KWARA PARADOX */}
      <section className="py-16 lg:py-20 bg-[#F7F9F6] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
              The Problem
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] mb-4">
              The Kwara Paradox
            </h2>
            <p className="font-heading text-lg font-semibold text-[#006400] mb-4">
              We have everything we need, but we are not getting the results.
            </p>
            <div className="space-y-4 text-base text-[#666666] leading-relaxed">
              <p>
                Kwara State combines abundant arable land, strategic geographic positioning
                between Nigeria’s northern and southern commercial corridors, mineral deposits,
                rich cultural heritage, and an expanding youthful workforce.
              </p>
              <p>
                Yet persistent gaps in industrial value-addition, internally generated revenue,
                formal job creation, and coordination between research institutions and public
                policy hold back broad-based prosperity.
              </p>
              <p>
                The Kwara Development Thesis addresses this disconnect by linking empirical
                research directly to sector roadmaps, legislative proposals, and community
                implementation across all 16 Local Government Areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE SOLUTION: FIVE GOLDMINE SECTORS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
              The Solution
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] mb-3">
              Five Goldmine Sectors. Eight Policy Chapters. One Development Vision.
            </h2>
            <p className="text-base text-[#666666]">
              Strategic economic sectors identified for coordinated research, policy reform, and
              productive investment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GOLDMINE_SECTORS.map((sector) => (
              <div key={sector.id} id={sector.id} className="scroll-mt-24">
                <SectorCard sector={sector} showFocusAreas />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EIGHT POLICY CHAPTERS */}
      <section id="chapters" className="py-16 lg:py-24 bg-[#F7F9F6] border-y border-neutral-200 scroll-mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
              Thesis Architecture
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] mb-3">
              Eight Policy Chapters
            </h2>
            <p className="text-base text-[#666666]">
              Select any chapter below to view its thematic scope and PDF publication status.
            </p>
          </div>

          <ChapterAccordion chapters={THESIS_CHAPTERS} />
        </div>
      </section>

      {/* DOWNLOAD SECTION */}
      <section id="downloads" className="py-16 lg:py-24 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
              Publications & Downloads
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#222222] mb-3">
              Access The Kwara Development Thesis
            </h2>
            <p className="text-base text-[#666666]">
              Download links activate automatically once official PDFs are placed in{' '}
              <code className="font-mono text-xs bg-[#F7F9F6] px-1.5 py-0.5 rounded">
                /public/documents/
              </code>{' '}
              and configured in{' '}
              <code className="font-mono text-xs bg-[#F7F9F6] px-1.5 py-0.5 rounded">
                src/data/publications.ts
              </code>
              .
            </p>
          </div>

          {/* Primary Document Action Bar */}
          <div className="flex flex-wrap items-center gap-3.5 mb-10 pb-8 border-b border-neutral-200">
            {execSummaryDoc?.status === 'available' && execSummaryDoc.fileUrl ? (
              <a
                href={execSummaryDoc.fileUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Executive Summary</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-[#F7F9F6] border border-neutral-300 text-[#666666] rounded-sm">
                <Clock className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Download Executive Summary (Coming Soon)</span>
              </span>
            )}

            {fullThesisDoc?.status === 'available' && fullThesisDoc.fileUrl ? (
              <a
                href={fullThesisDoc.fileUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Full Thesis</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium bg-[#F7F9F6] border border-neutral-300 text-[#666666] rounded-sm">
                <Clock className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Download Full Thesis (Coming Soon)</span>
              </span>
            )}

            <Button href="#request-brief" variant="gold">
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Request a Policy Brief</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {THESIS_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="p-6 bg-[#F7F9F6] border border-neutral-200 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono text-[#006400] mb-2">
                    {doc.category} · {doc.status === 'available' ? 'PDF Ready' : 'Coming Soon'}
                  </p>
                  <h3 className="font-heading text-lg font-semibold text-[#222222] mb-2">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed mb-4">
                    {doc.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200">
                  {doc.status === 'available' && doc.fileUrl ? (
                    <a
                      href={doc.fileUrl}
                      download
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#006400] hover:text-[#004b00]"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  ) : (
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#666666]">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>{doc.releaseNote}</span>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Policy Brief Request Form */}
          <div
            id="request-brief"
            className="scroll-mt-24 bg-[#F7F9F6] border border-neutral-200 rounded-sm p-6 sm:p-10"
          >
            <div className="max-w-2xl mb-6">
              <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
                Institutional Requests
              </p>
              <h3 className="font-heading text-2xl font-bold text-[#222222] mb-2">
                Request a Policy Brief
              </h3>
              <p className="text-sm text-[#666666]">
                Government offices, academic departments, traditional councils, and development
                partners may request advance copies or custom policy briefs using this form.
              </p>
            </div>
            <PolicyBriefRequestForm />
          </div>

          <div className="mt-6">
            <BrowserSubmissionsPanel filterFormName="Policy Brief Request" />
          </div>
        </div>
      </section>
    </div>
  );
}
