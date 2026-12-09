import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SITE_CONFIG } from '../data/siteConfig';

export default function PrivacyPolicy() {
  useDocumentMeta({
    title: 'Privacy Policy',
    description:
      'Privacy Policy for TOWN AND GOWN ENGAGEMENT INITIATIVE (TAGEI) covering website inquiries, applications, and data protection.',
    path: '/privacy-policy',
  });

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-[#006400] mb-2">
          Legal & Governance
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#222222] mb-3">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#666666] mb-8 pb-6 border-b border-neutral-200">
          Effective Date: 2026 · {SITE_CONFIG.fullName} ({SITE_CONFIG.shortName}) — Editable
          Institutional Policy Template
        </p>

        <div className="space-y-6 text-sm sm:text-base text-[#222222] leading-relaxed">
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#006400] mb-2">
              1. Information We Collect
            </h2>
            <p className="text-[#666666]">
              When you submit a contact message, Research Associate application, partnership
              enquiry, volunteer form, or policy brief request through www.tagei.org, we
              collect only the details you voluntarily provide—such as your name, email address,
              telephone number, institutional affiliation, and message content.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#006400] mb-2">
              2. How We Use Information
            </h2>
            <p className="text-[#666666]">
              Submitted details are used solely to review applications, respond to institutional
              enquiries, share requested policy briefs, and coordinate TAGEI programs across
              Kwara State. We do not sell or lease personal contact information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#006400] mb-2">
              3. Browser Storage, Direct Messaging & Embedded Map
            </h2>
            <p className="text-[#666666]">
              Form drafts, saved reading bookmarks, and submitted entry copies are stored locally
              in your own browser (<code className="font-mono text-xs">localStorage</code>) and
              are not transmitted to an external database. Sending an inquiry opens your chosen
              email application or WhatsApp directly to communicate with the TAGEI secretariat. Our
              Contact page also includes an embedded location map for our Ilorin office; external
              map interactions are subject to{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#006400]"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#006400] mb-2">
              4. Contact for Data Requests
            </h2>
            <p className="text-[#666666]">
              To update or request deletion of information you have submitted to TAGEI, please
              email{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.primaryEmail}`}
                className="underline text-[#006400]"
              >
                {SITE_CONFIG.contact.primaryEmail}
              </a>{' '}
              or write to {SITE_CONFIG.contact.address}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
