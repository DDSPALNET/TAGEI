import { Link } from 'react-router-dom';
import {
  Sprout,
  Gem,
  Landmark,
  GraduationCap,
  HeartPulse,
  ArrowRight,
} from 'lucide-react';
import type { GoldmineSector } from '../data/sectors';
import { EditorialImage } from './EditorialImage';

const SECTOR_ICONS = {
  Sprout,
  Gem,
  Landmark,
  GraduationCap,
  HeartPulse,
};

export function SectorCard({
  sector,
  showFocusAreas = false,
}: {
  sector: GoldmineSector;
  showFocusAreas?: boolean;
}) {
  const Icon = SECTOR_ICONS[sector.iconName];

  return (
    <article className="group flex flex-col bg-white border border-neutral-200 rounded-sm overflow-hidden transition-colors duration-200 hover:border-[#006400]">
      <div className="aspect-[4/3] overflow-hidden bg-[#F7F9F6]">
        <EditorialImage
          src={sector.image}
          alt={sector.imageAlt}
          fallbackTitle={sector.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex-1 p-6 flex flex-col">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 text-xs text-[#666666] font-mono tabular-nums">
            <span>Sector {sector.order}</span>
            <span aria-hidden="true">·</span>
            <span>{sector.chapterRef}</span>
          </div>
          <Icon className="w-5 h-5 text-[#006400] shrink-0" aria-hidden="true" />
        </div>

        <h3 className="font-heading text-lg font-semibold text-[#222222] mb-2.5">
          {sector.title}
        </h3>

        <p className="text-sm text-[#666666] leading-relaxed mb-5 flex-1">
          {sector.summary}
        </p>

        {showFocusAreas && (
          <ul className="mb-5 pt-4 border-t border-neutral-100 space-y-1.5 text-xs text-[#222222]">
            {sector.focusAreas.map((area) => (
              <li key={area} className="flex items-start gap-2">
                <span className="text-[#D4AF37] font-bold" aria-hidden="true">
                  —
                </span>
                <span>{area}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="pt-4 border-t border-neutral-100">
          <Link
            to={`/thesis#${sector.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#006400] hover:text-[#004b00] transition-colors"
          >
            <span>Explore Sector</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
