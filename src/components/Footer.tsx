import { SPORTS, type SportName } from '../lib/domain';
import type { AppView } from '../lib/routes';
import { AllenBrandMarkSvg, FOOTER_SOCIAL_LINKS } from './BrandSvgs';

interface FooterProps {
  onNavigate: (view: AppView, opts?: { sport?: SportName; sectionId?: string }) => void;
  onStartDesign: (sport?: SportName) => void;
  onOpenQuote: () => void;
}

export function Footer({ onNavigate, onStartDesign, onOpenQuote }: FooterProps) {
  return (
    <footer className="bg-[#1B1611] text-zinc-300 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-2">
              <AllenBrandMarkSvg variant="light" />
              <span className="font-display text-xs tracking-[0.08em] text-white">
                ALLEN SPORTSWEAR
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-white tracking-tight leading-[1.02]">
              DRESS YOUR
              <br />
              TEAM.
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartDesign()}
                className="px-5 py-2.5 bg-white hover:bg-zinc-200 text-[#16130F] text-xs font-semibold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
              >
                Start a design →
              </button>
              <button
                type="button"
                onClick={onOpenQuote}
                className="px-5 py-2.5 border border-white/25 hover:border-white/60 text-white text-xs font-semibold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
              >
                Get a quote
              </button>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              A veteran-owned, family-run shop. Two decades making team uniforms, from rec leagues
              to colleges. Florida based.
            </p>
            <p className="text-xs text-zinc-500">
              1809 E Broadway St, Unit 140
              <br />
              Oviedo, FL 32765
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Shop
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="text-white font-semibold hover:text-[#D71C24] transition-colors cursor-pointer text-left"
                >
                  All Uniforms
                </button>
              </li>
              {SPORTS.map((sport) => (
                <li key={sport}>
                  <button
                    type="button"
                    onClick={() => onNavigate('sport', { sport })}
                    className="text-zinc-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {sport}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Company
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('design')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Draftboard Designs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('how-it-works')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('the-huddle')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  The Huddle
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('promos')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Promos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Help
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faqs')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('size-charts')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Size Charts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('distributor')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Become a Distributor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('track')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Admin Portal
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Authentic 7-icon Social Strip from allensportswear.com */}
        <div className="py-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Follow Us
          </span>
          <div className="flex items-center gap-4 text-zinc-400">
            {FOOTER_SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.aria}
                title={soc.name}
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={soc.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[11px] text-zinc-500">
          <div className="flex flex-wrap items-center gap-2">
            <a href="tel:4076414900" className="text-zinc-300 hover:text-white transition-colors">
              (407) 641-4900
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:sales@allensportswear.com"
              className="text-zinc-300 hover:text-white transition-colors"
            >
              sales@allensportswear.com
            </a>
            <span aria-hidden="true">·</span>
            <span>SDVOSB Certified · Veteran-Owned · Family-Owned</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Terms
            </button>
            <span aria-hidden="true">·</span>
            <span>© 2026 Allen Sportswear, Inc. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
