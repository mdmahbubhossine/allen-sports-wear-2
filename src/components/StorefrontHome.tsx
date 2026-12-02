import { Minus, Plus, X } from 'lucide-react';
import { useState } from 'react';
import {
  formatCurrency,
  getTotalSkuStock,
  SPORTS,
  type InventorySku,
  type SportName,
} from '../lib/domain';
import { BRAND_MEDIA, SPORT_IMAGES, SPORT_TAGLINES } from '../lib/media';
import type { AppView } from '../lib/routes';
import { PlayTriangleSvg } from './BrandSvgs';

interface StorefrontHomeProps {
  skus: InventorySku[];
  loadingSkus: boolean;
  onStartDesign: (sport?: SportName, skuId?: number) => void;
  onOpenQuote: () => void;
  onNavigate: (view: AppView, opts?: { sport?: SportName }) => void;
}

const FAQS = [
  {
    q: 'How long does it take to get custom uniforms from Allen Sportswear?',
    a: 'Standard production turnaround is 3 to 4 weeks from final approved design and roster confirmation. Rush schedules are available for tournament deadlines—ask your rep when requesting a quote.',
  },
  {
    q: "What's the minimum order size?",
    a: 'Team uniform orders start at just 8 pieces, making custom sublimated and tackle-twill kits accessible for travel squads, rec teams, and school programs. Single production samples are also available.',
  },
  {
    q: 'Do you offer tax-exempt pricing for schools and AAU teams?',
    a: 'Yes. Schools, school districts, and registered 501(c)(3) / AAU organizations qualify for tax-exempt checkout and volume tier pricing starting at 15 and 30+ uniforms.',
  },
  {
    q: 'Do you ship nationwide?',
    a: 'Yes, we ship sorted team boxes from our Oviedo, Florida headquarters to all 50 states and military APO/FPO addresses worldwide.',
  },
  {
    q: 'Can I see a design mockup before ordering?',
    a: 'You can build your live colorway, pattern, and roster right in our Uniform Customizer, or request a complimentary designer proof. After ordering, we also send photos of a real stitched production sample before the full run.',
  },
  {
    q: 'What if I need to add a player or change a size mid-order?',
    a: 'One dedicated rep owns your order from proof to delivery. Add-on jerseys and roster size adjustments are handled directly with your rep before full-run cutting begins.',
  },
];

const TEAM_COLUMNS: Array<Array<{ label: string; bold?: boolean }>> = [
  [
    { label: 'Rec leagues' },
    { label: 'Middle schools' },
    { label: 'High schools' },
    { label: 'Colleges' },
    { label: 'AAU clubs' },
  ],
  [
    { label: 'Travel teams' },
    { label: 'Semi-pro teams' },
    { label: 'Nonprofit teams' },
    { label: 'The Air Force*', bold: true },
    { label: 'West Point*', bold: true },
  ],
  [
    { label: 'Units deployed overseas*' },
    { label: 'Dude Perfect*', bold: true },
    { label: "Tyler Perry's Meet the Browns*", bold: true },
  ],
];

type SportFilter = 'all' | 'court' | 'field';
const COURT_SPORTS: SportName[] = ['Basketball', 'Volleyball', 'Cheerleading'];

export function StorefrontHome({
  skus,
  loadingSkus,
  onStartDesign,
  onOpenQuote,
  onNavigate,
}: StorefrontHomeProps) {
  const [sportFilter, setSportFilter] = useState<SportFilter>('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [revealModalOpen, setRevealModalOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredSports = SPORTS.filter((sport) => {
    if (sportFilter === 'court') return COURT_SPORTS.includes(sport);
    if (sportFilter === 'field') return !COURT_SPORTS.includes(sport);
    return true;
  });

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div id="top">
      {/* 1. Hero Banner */}
      <section className="relative bg-[#1B1611] text-white overflow-hidden">
        <div className="absolute inset-0">
          {!failedImages.hero ? (
            <img
              src={BRAND_MEDIA.heroAction}
              alt="Competitive athlete driving to the hoop in black and crimson Allen Sportswear uniform"
              referrerPolicy="no-referrer"
              onError={() => markImageFailed('hero')}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#231C16] via-[#1B1611] to-black" />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#1B1611]/92 via-[#1B1611]/65 to-[#1B1611]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl space-y-5">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/75">
              Custom team sports uniforms
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] leading-[0.98] tracking-tight text-white">
              GIVE YOUR TEAM SOMETHING THEY{' '}
              <span className="text-[#D71C24]">CAN’T WAIT</span> TO PUT ON.
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-lg">
              For two decades, teams across the country have trusted us to get it right. So have a
              few you’d recognize.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onStartDesign()}
                className="px-6 py-3 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs sm:text-sm font-semibold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
              >
                Start a design →
              </button>
              <button
                type="button"
                onClick={onOpenQuote}
                className="px-6 py-3 border border-white/35 bg-black/25 hover:border-white hover:bg-white/10 text-white text-xs sm:text-sm font-semibold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
              >
                Get a quote
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-white/80">
              <span className="text-[#F59E0B] tracking-tight" aria-hidden="true">
                ★★★★★
              </span>
              <strong className="font-semibold text-white">
                5.0 on Google, 96% recommend on Facebook
              </strong>
              <span className="text-white/50" aria-hidden="true">
                ·
              </span>
              <span className="text-white/70">Teams reorder season after season</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Coach Statement Split (White) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#78716C]">
                The thing every coach feels
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#16130F] leading-[1.04]">
                YOUR TEAM SHOULD{' '}
                <span className="font-serif-italic font-normal text-[#93091F] lowercase tracking-normal">
                  look like they mean it.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-xl">
                You’ve seen it. Gear that looks flat in the stands, or quits by mid-season. Your
                kids feel the difference the second they pull it on, and so do the parents in the
                bleachers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Who You're Working With (Warm Stone #F7F6F4) */}
      <section id="who-we-are" className="scroll-mt-16 bg-[#F7F6F4] py-16 sm:py-24 border-y border-[#E4E2DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-[4px] overflow-hidden border border-[#E4E2DD] bg-[#E8E5DF] aspect-[4/3]">
                {!failedImages.huddle ? (
                  <img
                    src={BRAND_MEDIA.teamHuddle}
                    alt="Youth basketball team in custom Allen Sportswear uniforms"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed('huddle')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#78716C] text-sm">
                    Real Allen Sportswear Team Photo
                  </div>
                )}
                <span className="absolute bottom-3 left-3 bg-[#16130F]/85 text-white text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-[2px]">
                  Real Allen Customers
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                  Who you’re working with
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-[#16130F] leading-[1.06]">
                  WE’VE MADE TEAM UNIFORMS FOR TWO DECADES.
                </h2>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  A veteran-owned, family-run shop. We build your gear ourselves, design it with
                  you, and make it to last a full season.
                </p>
              </div>

              <blockquote className="bg-white border border-[#E4E2DD] border-l-[3px] border-l-[#D71C24] rounded-[2px] p-5 space-y-2.5">
                <p className="font-quote text-sm sm:text-[15px] text-[#44403C] leading-relaxed">
                  “You guys went to extreme measures to make sure that I got exactly what I was
                  wanting, and I couldn’t have been more pleased with the results. They loved their
                  uniforms!”
                </p>
                <footer className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#78716C]">
                  — Coach Kyle, NCCS
                </footer>
              </blockquote>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-xs font-semibold text-[#D71C24] hover:underline cursor-pointer"
                >
                  Read our 20-year story →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Social Proof & Team Credibility (White) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#78716C]">
              Why teams trust us before they’ve held it
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#16130F] leading-[1.05]">
              TEAMS KEEP COMING BACK TO US.
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              We’re five-star rated across Google and Facebook, with a designer who works your look
              until it’s right and teams that reorder season after season.
            </p>
            <p className="text-xs font-semibold text-[#16130F]">
              7,000+ teams outfitted across all 50 states since 2004.
            </p>
          </div>

          {/* Unified Google Reviews Box matching reference */}
          <div className="bg-white border border-[#E4E2DD] rounded-[4px] overflow-hidden">
            <div className="px-6 sm:px-8 py-6 border-b border-[#E4E2DD] flex items-center gap-4">
              <span className="font-display text-3xl sm:text-4xl text-[#16130F] tabular-nums">
                5.0
              </span>
              <div className="space-y-0.5">
                <div className="text-sm text-[#F59E0B] tracking-wide" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78716C]">
                  On Google
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E2DD]">
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="text-xs text-[#F59E0B]" aria-hidden="true">
                    ★★★★★
                  </div>
                  <h3 className="font-serif-italic text-lg font-medium text-[#16130F]">
                    Beautiful, and exactly right.
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                    Marco was extremely attentive and responsive. The uniforms were beautiful, and
                    they were flexible in working within our budget.
                  </p>
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#78716C]">
                  Karin Georgeson · Athletic Director
                </p>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="text-xs text-[#F59E0B]" aria-hidden="true">
                    ★★★★★
                  </div>
                  <h3 className="font-serif-italic text-lg font-medium text-[#16130F]">
                    Filled our tight timeline.
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                    Marco was amazing on every step of production. He got our order sorted out and
                    the production quality was top notch.
                  </p>
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#78716C]">
                  Teigan Blondin · Costume Coordinator
                </p>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="text-xs text-[#F59E0B]" aria-hidden="true">
                    ★★★★★
                  </div>
                  <h3 className="font-serif-italic text-lg font-medium text-[#16130F]">
                    Eight years, every time.
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                    My players get stopped by opposing parents wanting to photograph our uniforms.
                    Every associate has one goal: make you very happy.
                  </p>
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#78716C]">
                  Michael Stamper · Youth Basketball Coach · 8 Years
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-5">
            <div className="space-y-2 max-w-2xl">
              <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#16130F]">
                And a lot of different teams trust us.
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Rec leagues, middle and high schools, colleges, AAU clubs, semi-pro and nonprofit
                teams across the country. The Air Force, West Point, units deployed overseas. Our
                uniforms have even appeared on Dude Perfect and in Tyler Perry’s Meet the Browns.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-2 text-xs text-[#57534E] pt-1">
              {TEAM_COLUMNS.map((col, colIdx) => (
                <ul key={colIdx} className="space-y-1.5">
                  {col.map((item) => (
                    <li
                      key={item.label}
                      className={item.bold ? 'font-bold text-[#16130F]' : 'text-[#57534E]'}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              ))}
            </div>

            <p className="text-[10px] text-[#78716C]">
              * Our uniforms have appeared with these organizations and productions. Not an
              endorsement or affiliation.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Find Your Sport (Warm Stone #F7F6F4, 4x2 Portrait Grid) */}
      <section
        id="find-your-sport"
        className="scroll-mt-16 bg-[#F7F6F4] py-16 sm:py-24 border-y border-[#E4E2DD]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                Every sport, custom built
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#16130F]">
                FIND YOUR SPORT.
              </h2>
              <p className="text-sm text-[#57534E]">
                Tackle twill, sublimation, and reversibles. Eight sports, live blank stock
                visibility, and one rep who owns your order from first design to final delivery.
              </p>
              <div className="pt-1 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="text-xs font-semibold text-[#D71C24] hover:underline cursor-pointer"
                >
                  Browse full 10-sport catalog →
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('design')}
                  className="text-xs font-semibold text-[#16130F] hover:text-[#D71C24] hover:underline cursor-pointer"
                >
                  Explore Draftboard starting points →
                </button>
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter sports"
              className="inline-flex items-center p-1 bg-white border border-[#E4E2DD] rounded-[2px] self-start"
            >
              <button
                type="button"
                onClick={() => setSportFilter('all')}
                className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                  sportFilter === 'all'
                    ? 'bg-[#16130F] text-white'
                    : 'text-[#57534E] hover:text-[#16130F]'
                }`}
              >
                All ({SPORTS.length})
              </button>
              <button
                type="button"
                onClick={() => setSportFilter('court')}
                className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                  sportFilter === 'court'
                    ? 'bg-[#16130F] text-white'
                    : 'text-[#57534E] hover:text-[#16130F]'
                }`}
              >
                Court &amp; Spirit
              </button>
              <button
                type="button"
                onClick={() => setSportFilter('field')}
                className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                  sportFilter === 'field'
                    ? 'bg-[#16130F] text-white'
                    : 'text-[#57534E] hover:text-[#16130F]'
                }`}
              >
                Field &amp; Diamond
              </button>
            </div>
          </div>

          {loadingSkus ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E4E2DD] rounded-[4px] p-2.5 animate-pulse"
                >
                  <div className="aspect-[3/4] bg-zinc-200 rounded-[2px]" />
                  <div className="pt-3 pb-1 px-1 space-y-2">
                    <div className="h-4 bg-zinc-200 rounded w-1/2" />
                    <div className="h-3 bg-zinc-100 rounded w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredSports.map((sport) => {
                const sportSkus = skus.filter((s) => s.sport === sport);
                const primarySku = sportSkus[0];
                const minPrice =
                  sportSkus.length > 0 ? Math.min(...sportSkus.map((s) => s.basePrice)) : 44;
                const totalStock = sportSkus.reduce(
                  (acc, s) => acc + getTotalSkuStock(s.stock),
                  0
                );
                const imgSrc = SPORT_IMAGES[sport];

                return (
                  <button
                    key={sport}
                    type="button"
                    onClick={() => onNavigate('sport', { sport })}
                    className="group text-left bg-white border border-[#E4E2DD] hover:border-[#16130F] rounded-[4px] p-2.5 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer"
                  >
                    <div className="aspect-[3/4] w-full bg-[#F2F0EC] overflow-hidden rounded-[2px]">
                      {!failedImages[sport] ? (
                        <img
                          src={imgSrc}
                          alt={`Custom ${sport} uniform by Allen Sportswear`}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(sport)}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#78716C] text-xs font-medium">
                          {sport} Kit
                        </div>
                      )}
                    </div>

                    <div className="pt-3 pb-1 px-1 flex-1 flex flex-col justify-between gap-1.5 w-full">
                      <div>
                        <h3 className="font-display text-sm sm:text-base text-[#16130F] group-hover:text-[#D71C24] transition-colors">
                          {sport}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-[#78716C]">
                          {SPORT_TAGLINES[sport]}
                        </p>
                      </div>
                      <div className="pt-1.5 mt-1 border-t border-[#F0EEE9] flex items-center justify-between text-[11px] font-mono tabular-nums text-[#57534E]">
                        <span>From {formatCurrency(minPrice)}</span>
                        <span className="text-[#D71C24] font-sans font-semibold group-hover:translate-x-0.5 transition-transform">
                          {totalStock > 0 ? `${totalStock} ready` : 'Explore →'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 6. How It Works (White) */}
      <section id="how-it-works" className="scroll-mt-16 bg-white py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-3 max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
              How it works
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#16130F] leading-[1.04]">
              UNIFORMS, HANDLED.
              <br />
              YOU COACH.
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Your rep handles the details so you don’t have to. Sizes, numbers, names, all
              organized and confirmed before anything goes to production.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-[#E4E2DD] rounded-[4px] space-y-2.5">
              <span className="font-mono text-xs font-bold text-[#D71C24]">01</span>
              <h3 className="text-sm sm:text-base font-bold text-[#16130F]">
                Your rep builds it with you
              </h3>
              <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                A real person works your design, your colors, and your numbers until the look is
                exactly yours.
              </p>
            </div>
            <div className="p-6 bg-white border border-[#E4E2DD] rounded-[4px] space-y-2.5">
              <span className="font-mono text-xs font-bold text-[#D71C24]">02</span>
              <h3 className="text-sm sm:text-base font-bold text-[#16130F]">
                One rep owns your order
              </h3>
              <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                Sizes, numbers, and deadlines coordinated for you, from first proof to the loading
                dock. One call when you need anything.
              </p>
            </div>
            <div className="p-6 bg-white border border-[#E4E2DD] rounded-[4px] space-y-2.5">
              <span className="font-mono text-xs font-bold text-[#D71C24]">03</span>
              <h3 className="text-sm sm:text-base font-bold text-[#16130F]">
                The whole order ships to you
              </h3>
              <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                It arrives together, sorted and ready, for the moment your team tears open the box.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#78716C]">
              Ask your rep about our team programs. Brand ambassadors, military and first responders,
              and volume orders all unlock better pricing.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="text-xs font-semibold text-[#D71C24] hover:underline cursor-pointer shrink-0"
            >
              Read full 5-phase process →
            </button>
          </div>
        </div>
      </section>

      {/* 7. Watch A Team Open The Box (Dark #1B1611 Full-Bleed Reveal Banner) */}
      <section className="relative bg-[#1B1611] text-white overflow-hidden">
        <div className="absolute inset-0">
          {!failedImages.revealBox ? (
            <img
              src={BRAND_MEDIA.revealBox}
              alt="Athletes unboxing custom Allen Sportswear uniforms in the locker room"
              referrerPolicy="no-referrer"
              onError={() => markImageFailed('revealBox')}
              className="w-full h-full object-cover object-center opacity-55"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#2A221B] to-[#1B1611]" />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1B1611]/95 via-[#1B1611]/55 to-[#1B1611]/40"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 py-24 sm:py-36">
          <div className="max-w-2xl space-y-3">
            <button
              type="button"
              onClick={() => setRevealModalOpen(true)}
              className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 hover:text-white transition-colors cursor-pointer group"
            >
              <span className="w-6 h-6 rounded-full bg-white/15 border border-white/30 flex items-center justify-center group-hover:bg-[#D71C24] group-hover:border-[#D71C24] transition-colors">
                <PlayTriangleSvg size={11} className="text-white ml-0.5" />
              </span>
              <span>Watch · The Reveal</span>
            </button>

            <h2 className="font-display text-3xl sm:text-5xl text-white tracking-tight leading-[1.02]">
              WATCH A TEAM OPEN THE BOX.
            </h2>

            <p className="font-serif-italic text-base sm:text-xl text-white/85 max-w-xl leading-snug">
              “The best part of this job is the moment the gear comes out and the whole team loses
              it.”
            </p>
          </div>
        </div>
      </section>

      {/* 8. You're Not Flying Blind (White) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                After you order
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#16130F] leading-[1.04]">
                YOU’RE NOT
                <br />
                <span className="font-serif-italic font-normal text-[#93091F] lowercase tracking-normal">
                  flying blind.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Once you order, we make a production sample of your actual gear and send you photos,
                so you see exactly what’s coming before the full run.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-[4px] overflow-hidden border border-[#E4E2DD] bg-[#F7F6F4]">
                {!failedImages.sampleJersey ? (
                  <img
                    src={BRAND_MEDIA.sampleJersey}
                    alt="Finished tackle-twill baseball jersey production sample"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed('sampleJersey')}
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                ) : (
                  <div className="w-full h-72 sm:h-80 bg-[#EAE7E1] flex items-center justify-center text-sm text-[#78716C]">
                    Finished Production Sample
                  </div>
                )}
                <div className="absolute bottom-4 left-4 space-y-1">
                  <span className="inline-block bg-[#16130F] text-white text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-[2px]">
                    Finished Product
                  </span>
                  <p className="text-xs text-white bg-[#16130F]/75 px-2.5 py-1 rounded-[2px]">
                    Your actual gear, before the full run
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Looks Like More. Costs Less. (Warm Stone #F7F6F4) */}
      <section className="bg-[#F7F6F4] py-16 sm:py-24 border-y border-[#E4E2DD]">
        <div className="max-w-[760px] mx-auto px-4 sm:px-6 text-center space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            What coaches tell us after they switch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#16130F] leading-[1.06]">
            LOOKS LIKE MORE.{' '}
            <span className="font-serif-italic font-normal text-[#93091F] lowercase tracking-normal">
              costs less.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-xl mx-auto">
            We hear it every season from coaches who came from the national names. The gear holds up
            longer, the look on the floor is stronger, and the price surprises them. We make it
            ourselves. That’s why.
          </p>
        </div>
      </section>

      {/* 10. Before You Reach Out FAQs (White) */}
      <section id="faqs" className="scroll-mt-16 bg-white py-16 sm:py-24">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
              Common questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#16130F]">
              Before you reach out.
            </h2>
          </div>

          <div className="divide-y divide-[#E4E2DD] border-y border-[#E4E2DD]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[#16130F] group-hover:text-[#D71C24] transition-colors">
                      {item.q}
                    </span>
                    <span className="text-[#78716C] shrink-0" aria-hidden="true">
                      {isOpen ? <Minus className="w-4 h-4 text-[#D71C24]" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('faqs')}
              className="text-xs font-semibold text-[#D71C24] hover:underline cursor-pointer"
            >
              View all 30 FAQs →
            </button>
          </div>
        </div>
      </section>

      {/* 11. Closing CTA (Warm Stone #F7F6F4) */}
      <section className="bg-[#F7F6F4] py-20 sm:py-28 border-t border-[#E4E2DD]">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 text-center space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            Let’s get started
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] text-[#16130F] leading-[1.0]">
            LET’S DRESS YOUR
            <br />
            TEAM.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onStartDesign()}
              className="px-6 py-3 bg-[#16130F] hover:bg-[#D71C24] text-white text-xs sm:text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
            >
              Start a design →
            </button>
            <button
              type="button"
              onClick={onOpenQuote}
              className="px-6 py-3 bg-white border border-[#D4D1CA] hover:border-[#16130F] text-[#16130F] text-xs sm:text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
            >
              Get a quote
            </button>
          </div>
        </div>
      </section>

      {/* Team Reveal Showcase Modal */}
      {revealModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reveal-modal-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-2xl bg-[#1B1611] text-white border border-white/15 rounded-[4px] overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                  Game-Day Box Reveal
                </p>
                <h3 id="reveal-modal-title" className="font-display text-lg text-white">
                  SORTED BY PLAYER, READY FOR TIP-OFF
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRevealModalOpen(false)}
                aria-label="Close reveal dialog"
                className="p-2 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-black overflow-hidden">
              <img
                src={BRAND_MEDIA.revealBox}
                alt="Team opening sorted uniform box"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 space-y-1">
                <span className="inline-block bg-[#D71C24] text-white text-[10px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 rounded-[2px]">
                  Every Kit Packed By Number
                </span>
                <p className="font-serif-italic text-base sm:text-lg text-white">
                  “The best part of this job is the moment the gear comes out and the whole team
                  loses it.”
                </p>
              </div>
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#16130F]">
              <p className="text-xs text-zinc-300 leading-relaxed max-w-md">
                Every Allen Sportswear order ships individually bagged by player name and jersey
                number after you sign off on the stitched production sample.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRevealModalOpen(false);
                  onStartDesign();
                }}
                className="px-5 py-2.5 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs font-semibold rounded-[2px] whitespace-nowrap cursor-pointer"
              >
                Start a design →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
