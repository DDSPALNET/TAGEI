import { MapPin, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function OfficeMap() {
  const encodedQuery = encodeURIComponent(SITE_CONFIG.contact.mapQuery);
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="border border-neutral-200 rounded-sm overflow-hidden bg-white">
      <div className="h-[380px] sm:h-[420px] w-full bg-[#F7F9F6]">
        <iframe
          title="TOWN AND GOWN ENGAGEMENT INITIATIVE (TAGEI) Office Location — Ilorin, Kwara State"
          src={googleMapsEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="px-5 py-3.5 bg-[#F7F9F6] border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#666666]">
        <span className="inline-flex items-start sm:items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-[#006400] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>{SITE_CONFIG.contact.address}</span>
        </span>
        <a
          href={googleMapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-[#006400] hover:text-[#004b00] whitespace-nowrap shrink-0"
        >
          <span>Open Location in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
