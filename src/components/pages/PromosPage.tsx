import { Check, Tag } from 'lucide-react';
import type { SportName } from '../../lib/domain';
import type { AppView } from '../../lib/routes';

interface PromosPageProps {
  onStartDesign: (sport?: SportName) => void;
  onOpenQuote: (sport?: SportName) => void;
  onNavigate: (view: AppView) => void;
}

export function PromosPage({ onStartDesign, onOpenQuote, onNavigate }: PromosPageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1B1611] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            Deals
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-white leading-[1.02]">
            CURRENT PROMOS
          </h1>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
            The latest deals on custom team uniforms. Questions? Call{' '}
            <a href="tel:4076414900" className="text-white underline hover:text-[#D71C24]">
              (407) 641-4900
            </a>{' '}
            or reach us at{' '}
            <a
              href="mailto:sales@allensportswear.com"
              className="text-white underline hover:text-[#D71C24]"
            >
              sales@allensportswear.com
            </a>
            .
          </p>
        </div>
      </section>

      {/* Main Promos Grid */}
      <section className="bg-[#F7F6F4] py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
          {/* Featured Promo */}
          <div className="bg-white border-2 border-[#16130F] rounded-[4px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#D71C24]">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Limited Time</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl text-[#16130F]">
                END OF SCHOOL YEAR HOME AND AWAY BOGO
              </h2>
              <p className="font-serif-italic text-xl sm:text-2xl text-[#93091F]">
                Buy One, Get 40% Off — All uniform styles included.
              </p>
              <p className="text-xs sm:text-sm text-[#57534E]">
                One offer per order. Cannot be combined with other discounts. Applied at checkout.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onStartDesign()}
                  className="px-6 py-3 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
                >
                  START A DESIGN →
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote('Basketball')}
                  className="px-6 py-3 border border-[#D4D1CA] hover:border-[#16130F] text-[#16130F] text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
                >
                  GET TEAM PRICING
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#1B1611] text-white rounded-[4px] p-6 text-center space-y-2">
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Promo Code
              </div>
              <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.12em] text-white">
                BOGO40
              </div>
              <div className="text-xs text-zinc-400">
                Mention to your rep or enter when ordering home &amp; away kits
              </div>
            </div>
          </div>

          {/* Secondary Promos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E4E2DD] rounded-[4px] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                  Referral Program
                </p>
                <h2 className="font-display text-2xl text-[#16130F]">$100 REFERRAL BONUS</h2>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  Refer a fellow coach or program director. When they place an order of $1,000 or
                  more, you get $100.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="self-start px-5 py-2.5 bg-[#16130F] hover:bg-[#D71C24] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                START A REFERRAL →
              </button>
            </div>

            <div className="bg-white border border-[#E4E2DD] rounded-[4px] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                  Shipping
                </p>
                <h2 className="font-display text-2xl text-[#16130F]">
                  FREE SHIPPING ON ORDERS OVER $3,499
                </h2>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  Orders over $3,499 ship free. No code needed. Plus enjoy standard Team Bag free
                  shipping thresholds built right into checkout.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onStartDesign()}
                  className="px-5 py-2.5 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
                >
                  START A DESIGN
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote('Basketball')}
                  className="px-5 py-2.5 border border-[#D4D1CA] hover:border-[#16130F] text-[#16130F] text-xs font-semibold rounded-[2px] cursor-pointer"
                >
                  GET TEAM PRICING
                </button>
              </div>
            </div>
          </div>

          {/* Automatic Builder Volume Tiers */}
          <div className="bg-white border border-[#E4E2DD] rounded-[4px] p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                Automatic Builder Discounts
              </p>
              <h2 className="font-display text-2xl text-[#16130F]">
                VOLUME &amp; SERVICE PROGRAMS
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] space-y-1">
                <div className="text-xs font-bold uppercase tracking-[0.06em] text-[#D71C24]">
                  15–29 Uniforms
                </div>
                <div className="font-display text-xl text-[#16130F]">8% OFF TEAM ORDER</div>
                <p className="text-xs text-[#57534E]">
                  Applied automatically in the Uniform Builder and Team Bag checkout.
                </p>
              </div>
              <div className="p-4 bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] space-y-1">
                <div className="text-xs font-bold uppercase tracking-[0.06em] text-[#D71C24]">
                  30+ Uniforms
                </div>
                <div className="font-display text-xl text-[#16130F]">15% OFF PROGRAM ORDER</div>
                <p className="text-xs text-[#57534E]">
                  Ideal for school departments, multi-age clubs, and league-wide orders.
                </p>
              </div>
              <div className="p-4 bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] space-y-1">
                <div className="text-xs font-bold uppercase tracking-[0.06em] text-[#D71C24]">
                  Military &amp; First Responders
                </div>
                <div className="font-display text-xl text-[#16130F]">10% MILITARY DISCOUNT</div>
                <p className="text-xs text-[#57534E]">
                  Verified with service ID at quote time. Veteran-owned SDVOSB certified shop.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#57534E] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#D71C24]" /> Tax-exempt POs supported
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#D71C24]" /> Free mockup proofs before payment
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6 text-center space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl text-[#16130F]">
            READY TO GEAR UP YOUR TEAM?
          </h2>
          <p className="text-sm text-[#57534E]">
            Start your design or get a quote. A real person responds within one business day.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onStartDesign()}
              className="px-6 py-3 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
            >
              START A DESIGN
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote('Basketball')}
              className="px-6 py-3 border border-[#D4D1CA] hover:border-[#16130F] text-[#16130F] text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
            >
              GET TEAM PRICING
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
