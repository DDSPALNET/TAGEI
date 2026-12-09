import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Terms() {
  useDocumentMeta({
    title: 'Terms of Use',
    description:
      'Terms of Use for TOWN AND GOWN ENGAGEMENT INITIATIVE (TAGEI) website, research publications, and interactive services.',
    path: '/terms',
  });

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
          Legal & Governance
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222] mb-3">
          Terms of Use
        </h1>
        <p className="text-xs text-[#666666] mb-8 pb-6 border-b border-neutral-200">
          Effective Date: 2026 · {SITE_CONFIG.fullName} ({SITE_CONFIG.shortName}) — Editable
          Institutional Terms Template
        </p>

        <div className="space-y-6 text-sm sm:text-base text-[#222222] leading-relaxed">
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#006400] mb-2">
              1. Acceptance of Terms
            </h2>
            <p className="text-[#666666]">
              By accessing www.tagei.org, you agree to comply with these Terms of Use and all
              applicable laws of the Federal Republic of Nigeria.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#006400] mb-2">
              2. Intellectual Property & Research Attribution
            </h2>
            <p className="text-[#666666]">
              Unless otherwise noted, text, policy frameworks, and materials published under The
              Kwara Development Thesis remain the intellectual property of{' '}
              {SITE_CONFIG.fullName}. Academic, media, and policy citations are welcomed with
              appropriate institutional attribution.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#006400] mb-2">
              3. Non-Partisan Policy Disclaimer
            </h2>
            <p className="text-[#666666]">
              TAGEI is a non-partisan research and policy development initiative. Publications
              and policy recommendations are prepared for informational, academic, and public
              policy dialogue purposes.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#006400] mb-2">
              4. External Links & Embedded Map
            </h2>
            <p className="text-[#666666]">
              This website includes links to external platforms (such as WhatsApp and map
              directions for our Ilorin office). Use of third-party external links or embedded
              maps is governed by the respective provider’s terms of service, including the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#006400]"
              >
                Google Maps Terms of Service
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#006400] mb-2">
              5. Enquiries
            </h2>
            <p className="text-[#666666]">
              Questions regarding these Terms of Use may be directed to{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.primaryEmail}`}
                className="underline text-[#006400]"
              >
                {SITE_CONFIG.contact.primaryEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
