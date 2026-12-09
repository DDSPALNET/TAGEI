import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'The Thesis', to: '/thesis' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'News & Publications', to: '/news' },
  { label: 'Get Involved', to: '/get-involved' },
  { label: 'Contact', to: '/contact' },
];

export function TageiWordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {SITE_CONFIG.officialLogoUrl ? (
        <span
          className={`inline-flex items-start justify-center rounded-full overflow-hidden bg-white shrink-0 ${
            inverted
              ? 'w-12 h-12 ring-2 ring-[#D4AF37]/70'
              : 'w-10 h-10 ring-1 ring-neutral-200'
          }`}
        >
          <img
            src={SITE_CONFIG.officialLogoUrl}
            alt="TAGEI Official Logo"
            className="w-[106%] max-w-none h-auto -translate-y-[17.5%]"
          />
        </span>
      ) : (
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="1"
            y="1"
            width="30"
            height="30"
            rx="2"
            fill={inverted ? '#FFFFFF' : '#006400'}
          />
          <path
            d="M7 22H25M9 22V13M16 22V10M23 22V13"
            stroke={inverted ? '#006400' : '#FFFFFF'}
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <path
            d="M7 11.5C11.5 7.5 20.5 7.5 25 11.5"
            stroke="#D4AF37"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span
        className={`font-heading text-lg font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#006400]'
        }`}
      >
        TAGEI
      </span>
    </span>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          aria-label="TAGEI Home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2"
        >
          <TageiWordmark />
        </Link>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#006400] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#D4AF37]'
                    : 'text-[#222222] hover:text-[#006400]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Gold Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/get-involved#donate"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 min-h-[40px] text-xs font-heading font-semibold tracking-wider uppercase bg-[#D4AF37] text-[#111111] hover:bg-[#c39e28] rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            DONATE
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#222222] hover:text-[#006400] rounded-sm border border-neutral-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-all duration-200 border-t border-neutral-200 bg-white ${
          mobileOpen ? 'max-h-[540px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-3 py-3 min-h-[44px] flex items-center text-sm font-medium rounded-sm transition-colors ${
                  isActive
                    ? 'bg-[#F7F9F6] text-[#006400] font-semibold'
                    : 'text-[#222222] hover:bg-[#F7F9F6] hover:text-[#006400]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 mt-2 border-t border-neutral-200">
            <Link
              to="/get-involved#donate"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3 min-h-[44px] text-sm font-heading font-semibold tracking-wider uppercase bg-[#D4AF37] text-[#111111] hover:bg-[#c39e28] rounded-sm"
            >
              DONATE
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
