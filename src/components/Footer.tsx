import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Linkedin,
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  MessageCircle,
  X as CloseIcon,
} from 'lucide-react';
import { SITE_CONFIG, type SocialChannel } from '../data/siteConfig';
import { TageiWordmark } from './Navbar';

function XBrandIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function getSocialIcon(id: SocialChannel['id']) {
  switch (id) {
    case 'linkedin':
      return <Linkedin className="w-4 h-4" aria-hidden="true" />;
    case 'x':
      return <XBrandIcon className="w-4 h-4" />;
    case 'facebook':
      return <Facebook className="w-4 h-4" aria-hidden="true" />;
    case 'instagram':
      return <Instagram className="w-4 h-4" aria-hidden="true" />;
  }
}

export function SocialLinksList({
  variant = 'dark',
}: {
  variant?: 'dark' | 'light';
}) {
  const [selectedPending, setSelectedPending] = useState<SocialChannel | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async (handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <ul className="space-y-2.5">
        {SITE_CONFIG.socialChannels.map((channel) => {
          const baseItemClass =
            variant === 'dark'
              ? 'inline-flex items-center gap-2.5 text-sm text-white/80 hover:text-[#D4AF37] transition-colors cursor-pointer'
              : 'inline-flex items-center gap-2.5 text-sm text-[#222222] hover:text-[#006400] transition-colors cursor-pointer';

          if (channel.url) {
            return (
              <li key={channel.id}>
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={baseItemClass}
                >
                  {getSocialIcon(channel.id)}
                  <span>{channel.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                </a>
              </li>
            );
          }

          return (
            <li key={channel.id}>
              <button
                type="button"
                onClick={() => {
                  setCopied(false);
                  setSelectedPending(channel);
                }}
                className={baseItemClass}
              >
                {getSocialIcon(channel.id)}
                <span>
                  {channel.label} ({channel.handle})
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {selectedPending && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-channel-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="bg-white text-[#222222] max-w-md w-full rounded-sm border border-neutral-200 p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3
                id="social-channel-dialog-title"
                className="font-heading text-lg font-semibold text-[#006400]"
              >
                Official {selectedPending.label} Handle
              </h3>
              <button
                type="button"
                onClick={() => setSelectedPending(null)}
                aria-label="Close dialog"
                className="p-1.5 text-[#666666] hover:text-[#222222] cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#666666] leading-relaxed mb-4">
              TAGEI’s designated {selectedPending.label} handle is{' '}
              <span className="font-mono font-medium text-[#222222]">
                {selectedPending.handle}
              </span>
              . Verified external profile URLs can be added directly in{' '}
              <code className="font-mono text-xs bg-[#F7F9F6] px-1.5 py-0.5 rounded">
                src/data/siteConfig.ts
              </code>
              .
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(selectedPending.handle)}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-medium bg-[#006400] text-white hover:bg-[#004b00] rounded-sm cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Handle Copied' : `Copy ${selectedPending.handle}`}</span>
              </button>
              <Link
                to="/contact"
                onClick={() => setSelectedPending(null)}
                className="inline-flex items-center px-4 py-2 min-h-[40px] text-xs font-medium border border-neutral-300 text-[#222222] hover:bg-[#F7F9F6] rounded-sm"
              >
                Contact Secretariat
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#003800] text-white border-t border-[#004b00]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Institutional Intro */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <TageiWordmark inverted />
            </Link>
            <p className="font-heading text-sm font-semibold text-[#D4AF37] mb-3">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              {SITE_CONFIG.fullName} is a non-partisan think tank and policy development
              initiative connecting academia, government, traditional institutions, industry,
              and communities in Kwara State, Nigeria.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#D4AF37] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'The Thesis', to: '/thesis' },
                { label: 'Our Work', to: '/our-work' },
                { label: 'News & Publications', to: '/news' },
                { label: 'Get Involved', to: '/get-involved' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/80 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#D4AF37] mb-4">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.primaryEmail}`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {SITE_CONFIG.contact.primaryEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.secondaryEmail}`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {SITE_CONFIG.contact.secondaryEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-[#D4AF37] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors tabular-nums"
                >
                  WhatsApp ({SITE_CONFIG.contact.whatsappDisplay})
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#D4AF37] mb-4">
              Follow Us
            </h2>
            <SocialLinksList variant="dark" />
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/75">
          <p>
            &copy; {SITE_CONFIG.foundedYear} {SITE_CONFIG.fullName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link to="/terms" className="hover:text-[#D4AF37] transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
