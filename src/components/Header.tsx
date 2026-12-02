import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SPORTS, type SportName } from '../lib/domain';
import type { AppView } from '../lib/routes';
import { AllenBrandMarkSvg } from './BrandSvgs';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView, opts?: { sport?: SportName; sectionId?: string }) => void;
  onStartDesign: (sport?: SportName) => void;
  onOpenQuote: () => void;
  cartUnitCount: number;
  cartItemCount: number;
  onOpenCart: () => void;
}

export function Header({
  activeView,
  onNavigate,
  onStartDesign,
  onOpenQuote,
  cartUnitCount,
  cartItemCount,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sportsMenuOpen, setSportsMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSportsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNav = (view: AppView, opts?: { sport?: SportName; sectionId?: string }) => {
    setMobileMenuOpen(false);
    setSportsMenuOpen(false);
    onNavigate(view, opts);
  };

  const handleSportLanding = (sport: SportName) => {
    setMobileMenuOpen(false);
    setSportsMenuOpen(false);
    onNavigate('sport', { sport });
  };

  const handleSportBuild = (sport: SportName) => {
    setMobileMenuOpen(false);
    setSportsMenuOpen(false);
    onStartDesign(sport);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E4E2DD]">
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 md:gap-4">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home', { sectionId: 'top' });
          }}
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D71C24]"
        >
          <AllenBrandMarkSvg variant="dark" />
          <span className="font-display text-xs sm:text-sm tracking-[0.04em] text-[#16130F]">
            ALLEN SPORTSWEAR
          </span>
        </a>

        {/* Zone 2: Centered Uppercase Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#16130F]"
        >
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSportsMenuOpen((prev) => !prev)}
              aria-expanded={sportsMenuOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeView === 'sport' || activeView === 'shop' || activeView === 'design'
                  ? 'border-[#D71C24] text-[#D71C24]'
                  : 'border-transparent hover:text-[#D71C24]'
              }`}
            >
              <span>Sports</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${sportsMenuOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {sportsMenuOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-white border border-[#E4E2DD] rounded-[4px] shadow-lg py-1.5 z-50">
                <button
                  type="button"
                  onClick={() => handleNav('shop')}
                  className="w-full text-left px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#D71C24] hover:bg-[#F7F6F4] border-b border-[#E4E2DD] cursor-pointer"
                >
                  All Sports Catalog →
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('design')}
                  className="w-full text-left px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] border-b border-[#E4E2DD] cursor-pointer"
                >
                  Draftboard Designs
                </button>
                {SPORTS.map((sport) => (
                  <div
                    key={sport}
                    className="flex items-center justify-between hover:bg-[#F7F6F4] px-4 py-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => handleSportLanding(sport)}
                      className="flex-1 text-left py-0.5 text-xs font-medium normal-case tracking-normal text-[#16130F] hover:text-[#D71C24] transition-colors cursor-pointer"
                    >
                      {sport}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSportBuild(sport)}
                      className="text-[10px] font-semibold text-zinc-500 hover:text-[#D71C24] px-1.5 py-0.5 cursor-pointer"
                    >
                      Build →
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('how-it-works')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'how-it-works'
                ? 'border-[#D71C24] text-[#D71C24]'
                : 'border-transparent hover:text-[#D71C24]'
            }`}
          >
            How It Works
          </button>

          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'about'
                ? 'border-[#D71C24] text-[#D71C24]'
                : 'border-transparent hover:text-[#D71C24]'
            }`}
          >
            About
          </button>

          <button
            type="button"
            onClick={() => handleNav('promos')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'promos'
                ? 'border-[#D71C24] text-[#D71C24]'
                : 'border-transparent hover:text-[#D71C24]'
            }`}
          >
            Promos
          </button>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'contact'
                ? 'border-[#D71C24] text-[#D71C24]'
                : 'border-transparent hover:text-[#D71C24]'
            }`}
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => handleNav('track')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'track'
                ? 'border-[#D71C24] text-[#D71C24]'
                : 'border-transparent hover:text-[#D71C24]'
            }`}
          >
            Track Order
          </button>

          <button
            type="button"
            onClick={() => handleNav('admin')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'admin'
                ? 'border-[#D71C24] text-[#D71C24]'
                : 'border-transparent hover:text-[#D71C24]'
            }`}
          >
            Admin
          </button>
        </nav>

        {/* Zone 3: Quote + Design CTA + Team Bag */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden xl:inline-flex items-center px-3 py-2 border border-[#D4D1CA] hover:border-[#16130F] text-[#16130F] text-[11px] font-semibold uppercase tracking-[0.07em] rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get A Quote
          </button>

          <button
            type="button"
            onClick={() => handleNav('customizer')}
            className="hidden sm:inline-flex items-center px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-[#D71C24] hover:bg-[#B8151C] text-white"
          >
            Design Your Uniform
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open Team Bag (${cartItemCount} kits, ${cartUnitCount} uniforms)`}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#16130F] bg-[#F7F6F4] hover:bg-[#EAE7E1] border border-[#E4E2DD] rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D71C24]"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0 text-[#D71C24]" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="font-mono tabular-nums font-bold text-[#16130F]">
              {cartUnitCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-[2px] border border-[#E4E2DD] text-[#16130F] hover:bg-[#F7F6F4] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#E4E2DD] bg-white px-4 py-3 flex flex-col gap-1 max-h-[80vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => handleNav('shop')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            All Sports Catalog
          </button>
          <button
            type="button"
            onClick={() => handleNav('design')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            Draftboard Designs
          </button>
          <button
            type="button"
            onClick={() => handleNav('customizer')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#D71C24] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            Design Your Uniform
          </button>
          <button
            type="button"
            onClick={() => handleNav('how-it-works')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleNav('about')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNav('promos')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            Promos
          </button>
          <button
            type="button"
            onClick={() => handleNav('faqs')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            FAQs
          </button>
          <button
            type="button"
            onClick={() => handleNav('size-charts')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            Size Charts
          </button>
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => handleNav('track')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={() => handleNav('admin')}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            Admin Portal
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuote();
            }}
            className="text-left px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-[#16130F] hover:bg-[#F7F6F4] rounded-[2px]"
          >
            Get A Quote
          </button>
        </nav>
      )}
    </header>
  );
}
