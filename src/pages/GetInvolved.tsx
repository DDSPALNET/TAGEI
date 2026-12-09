import { BookOpen, Handshake, HeartHandshake, Landmark, Mail, MessageCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  DonationEnquiryForm,
  PartnershipEnquiryForm,
  ResearchAssociateForm,
  VolunteerApplicationForm,
} from '../components/ApplicationForms';
import { BrowserSubmissionsPanel } from '../components/BrowserSubmissionsPanel';

export default function GetInvolved() {
  useDocumentMeta({
    title: 'Get Involved – Partner, Research, Volunteer or Donate',
    description:
      'Join TAGEI as a Research Associate, Institutional Partner, Trustee, Volunteer, or Supporter to advance Kwara State development.',
    path: '/get-involved',
  });

  const hasConfiguredBank = Boolean(
    SITE_CONFIG.donation.bankName &&
      SITE_CONFIG.donation.accountName &&
      SITE_CONFIG.donation.accountNumber
  );

  return (
    <div>
      {/* Header */}
      <section className="bg-[#004b00] text-white py-16 lg:py-20 border-b border-[#003800]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37] mb-3">
            Get Involved
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white mb-5">
            Be Part of The Solution
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed mb-8">
            Kwara's future requires collective action. Join TAGEI in connecting research,
            leadership, resources, and communities to build a more prosperous state.
          </p>

          <div className="flex flex-wrap gap-2.5">
            {[
              { label: 'Research Associate', href: '#research-associate' },
              { label: 'Trustee or Partner', href: '#partner' },
              { label: 'Volunteer', href: '#volunteer' },
              { label: 'Donate', href: '#donate' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 min-h-[40px] inline-flex items-center text-xs font-medium bg-white/10 hover:bg-[#D4AF37] hover:text-[#111111] text-white border border-white/25 rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="py-16 lg:py-24 bg-[#F7F9F6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 1. BECOME A RESEARCH ASSOCIATE */}
          <section
            id="research-associate"
            className="scroll-mt-24 bg-white border border-neutral-200 rounded-sm p-6 sm:p-10"
          >
            <div className="flex items-start gap-4 mb-6 pb-6 border-b border-neutral-200">
              <span className="w-11 h-11 rounded-sm bg-[#F7F9F6] border border-neutral-200 flex items-center justify-center text-[#006400] shrink-0">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-mono text-[#006400] mb-1">Opportunity 01</p>
                <h2 className="font-heading text-2xl font-bold text-[#222222] mb-2">
                  BECOME A RESEARCH ASSOCIATE
                </h2>
                <p className="text-sm sm:text-base text-[#666666]">
                  Join our research network and contribute your expertise to The Kwara
                  Development Thesis.
                </p>
              </div>
            </div>
            <ResearchAssociateForm />
          </section>

          {/* 2. BECOME A TRUSTEE OR INSTITUTIONAL PARTNER */}
          <section
            id="partner"
            className="scroll-mt-24 bg-white border border-neutral-200 rounded-sm p-6 sm:p-10"
          >
            <div className="flex items-start gap-4 mb-6 pb-6 border-b border-neutral-200">
              <span className="w-11 h-11 rounded-sm bg-[#F7F9F6] border border-neutral-200 flex items-center justify-center text-[#006400] shrink-0">
                <Handshake className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-mono text-[#006400] mb-1">Opportunity 02</p>
                <h2 className="font-heading text-2xl font-bold text-[#222222] mb-2">
                  BECOME A TRUSTEE OR INSTITUTIONAL PARTNER
                </h2>
                <p className="text-sm sm:text-base text-[#666666]">
                  For senior leaders, institutions, and organizations interested in supporting
                  TAGEI's vision.
                </p>
              </div>
            </div>
            <PartnershipEnquiryForm />
          </section>

          {/* 3. VOLUNTEER */}
          <section
            id="volunteer"
            className="scroll-mt-24 bg-white border border-neutral-200 rounded-sm p-6 sm:p-10"
          >
            <div className="flex items-start gap-4 mb-6 pb-6 border-b border-neutral-200">
              <span className="w-11 h-11 rounded-sm bg-[#F7F9F6] border border-neutral-200 flex items-center justify-center text-[#006400] shrink-0">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-mono text-[#006400] mb-1">Opportunity 03</p>
                <h2 className="font-heading text-2xl font-bold text-[#222222] mb-2">
                  VOLUNTEER
                </h2>
                <p className="text-sm sm:text-base text-[#666666]">
                  Contribute your time, knowledge, and skills to meaningful development
                  initiatives.
                </p>
              </div>
            </div>
            <VolunteerApplicationForm />
          </section>

          {/* 4. DONATE */}
          <section
            id="donate"
            className="scroll-mt-24 bg-white border border-[#006400] rounded-sm p-6 sm:p-10"
          >
            <div className="flex items-start gap-4 mb-6 pb-6 border-b border-neutral-200">
              <span className="w-11 h-11 rounded-sm bg-[#006400] flex items-center justify-center text-[#D4AF37] shrink-0">
                <Landmark className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-mono text-[#006400] mb-1">Opportunity 04</p>
                <h2 className="font-heading text-2xl font-bold text-[#222222] mb-2">
                  DONATE
                </h2>
                <p className="text-sm sm:text-base text-[#666666]">
                  Support independent research, policy advocacy, and development initiatives for
                  Kwara State.
                </p>
              </div>
            </div>

            {hasConfiguredBank ? (
              <div className="mb-8 p-6 bg-[#F7F9F6] border border-neutral-200 rounded-sm space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#006400]">
                  Official Bank Transfer Details
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#666666]">Bank Name</dt>
                    <dd className="font-semibold text-[#222222] mt-0.5">
                      {SITE_CONFIG.donation.bankName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#666666]">Account Name</dt>
                    <dd className="font-semibold text-[#222222] mt-0.5">
                      {SITE_CONFIG.donation.accountName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#666666]">Account Number</dt>
                    <dd className="font-mono font-semibold text-[#006400] mt-0.5 tabular-nums">
                      {SITE_CONFIG.donation.accountNumber}
                    </dd>
                  </div>
                </dl>
                {SITE_CONFIG.donation.instructions && (
                  <p className="text-xs text-[#666666] leading-relaxed">
                    {SITE_CONFIG.donation.instructions}
                  </p>
                )}
              </div>
            ) : (
              <div className="mb-8 p-5 sm:p-6 bg-[#F7F9F6] border border-neutral-200 rounded-sm space-y-4 text-sm text-[#666666] leading-relaxed">
                <div>
                  <p className="font-semibold text-[#222222] mb-1">
                    Bank Transfer & Institutional Support Information
                  </p>
                  <p>
                    To request verified institutional bank transfer details or discuss research
                    sponsorship and grants, please contact the TAGEI secretariat directly via
                    email or WhatsApp, or complete the donation enquiry form below. Bank account
                    details can also be added directly in{' '}
                    <code className="font-mono text-xs text-[#222222]">
                      src/data/siteConfig.ts
                    </code>
                    .
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.primaryEmail}?subject=${encodeURIComponent(
                      'TAGEI Donation & Institutional Support Enquiry'
                    )}`}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email {SITE_CONFIG.contact.primaryEmail}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium bg-white border border-[#006400] text-[#006400] hover:bg-[#006400] hover:text-white rounded-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp {SITE_CONFIG.contact.whatsappDisplay}</span>
                  </a>
                </div>
              </div>
            )}

            <DonationEnquiryForm />
          </section>

          <BrowserSubmissionsPanel />
        </div>
      </div>
    </div>
  );
}
