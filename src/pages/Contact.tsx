import { Mail, Phone, MapPin, Globe, Clock, MessageCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SITE_CONFIG } from '../data/siteConfig';
import { ContactForm } from '../components/ContactForm';
import { OfficeMap } from '../components/OfficeMap';
import { SocialLinksList } from '../components/Footer';
import { BrowserSubmissionsPanel } from '../components/BrowserSubmissionsPanel';

export default function Contact() {
  useDocumentMeta({
    title: "Let's Connect – Contact TAGEI in Ilorin, Kwara State",
    description:
      'Contact TOWN AND GOWN ENGAGEMENT INITIATIVE (TAGEI) via email, phone, or visit our office in Ilorin, Kwara State, Nigeria.',
    path: '/contact',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#004b00] text-white py-16 lg:py-20 border-b border-[#003800]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#D4AF37] mb-3">
            Contact Secretariat
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white mb-5">
            Let's Connect
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            Whether you are a researcher, government official, development partner, investor,
            community leader, or concerned citizen, we welcome conversations that move Kwara
            forward.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F7F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8">
                <h2 className="font-heading text-xl font-bold text-[#222222] mb-6">
                  Official Contact Details
                </h2>

                <dl className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#006400] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#666666] mb-1">
                        Official Emails
                      </dt>
                      <dd className="space-y-1">
                        <div>
                          <a
                            href={`mailto:${SITE_CONFIG.contact.primaryEmail}`}
                            className="font-medium text-[#222222] hover:text-[#006400]"
                          >
                            {SITE_CONFIG.contact.primaryEmail}
                          </a>
                        </div>
                        <div>
                          <a
                            href={`mailto:${SITE_CONFIG.contact.secondaryEmail}`}
                            className="font-medium text-[#222222] hover:text-[#006400]"
                          >
                            {SITE_CONFIG.contact.secondaryEmail}
                          </a>
                        </div>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#006400] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#666666] mb-1">
                        Telephone
                      </dt>
                      <dd>
                        <a
                          href={SITE_CONFIG.contact.phoneHref}
                          className="font-medium text-[#222222] hover:text-[#006400] tabular-nums"
                        >
                          {SITE_CONFIG.contact.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MessageCircle
                      className="w-5 h-5 text-[#006400] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#666666] mb-1">
                        WhatsApp
                      </dt>
                      <dd>
                        <a
                          href={SITE_CONFIG.contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#222222] hover:text-[#006400] tabular-nums"
                        >
                          Message {SITE_CONFIG.contact.whatsappDisplay} on WhatsApp
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#006400] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#666666] mb-1">
                        Office Address
                      </dt>
                      <dd className="text-[#222222] leading-relaxed">
                        {SITE_CONFIG.contact.address}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Globe className="w-5 h-5 text-[#006400] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#666666] mb-1">
                        Official Website
                      </dt>
                      <dd className="font-medium text-[#222222]">{SITE_CONFIG.domain}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#006400] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#666666] mb-1">
                        Office Hours
                      </dt>
                      <dd className="text-[#222222]">{SITE_CONFIG.contact.officeHours}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-8">
                <h2 className="font-heading text-lg font-bold text-[#222222] mb-2">
                  Official Social Channels
                </h2>
                <p className="text-xs text-[#666666] mb-4">
                  Connect with TAGEI’s verified handles across major platforms.
                </p>
                <SocialLinksList variant="light" />
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7 space-y-6">
              <ContactForm />
              <BrowserSubmissionsPanel filterFormName="TAGEI Contact Form" />
            </div>
          </div>

          {/* Office Location Map */}
          <div className="mt-14">
            <h2 className="font-heading text-2xl font-bold text-[#222222] mb-4">
              Visit Our Ilorin Office
            </h2>
            <OfficeMap />
          </div>
        </div>
      </section>
    </div>
  );
}
