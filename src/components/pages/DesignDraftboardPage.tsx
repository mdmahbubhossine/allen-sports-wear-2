import { useEffect, useState } from 'react';
import type { InventorySku, SportName } from '../../lib/domain';
import type { AppView } from '../../lib/routes';
import {
  DraftboardClipboardCheckSvg,
  DraftboardDropletSvg,
  DraftboardHeadsetSvg,
  DraftboardJerseyIconSvg,
  DraftboardPlayCircleSvg,
  DraftboardShieldCheckSvg,
  DraftboardSparkSvg,
  DraftboardTrophySvg,
  DraftboardUploadSvg,
  DraftboardUsersSvg,
} from '../BrandSvgs';

interface DesignDraftboardPageProps {
  skus: InventorySku[];
  onStartDesign: (sport?: SportName, skuId?: number, templateId?: string) => void;
  onOpenQuote: (sport?: SportName) => void;
  onNavigate: (view: AppView, opts?: { sport?: SportName }) => void;
}

interface DesignCardItem {
  name: string;
  templateId: string;
  imageFile: string;
  alt: string;
}

interface StartingPointGroup {
  sport: SportName;
  headingPrefix: string;
  shortLabel: string;
  viewAllLabel: string;
  cards: DesignCardItem[];
}

const STARTING_GROUPS: StartingPointGroup[] = [
  {
    sport: 'Basketball',
    headingPrefix: 'POPULAR BASKETBALL',
    shortLabel: 'BASKETBALL',
    viewAllLabel: 'View all basketball →',
    cards: [
      { name: 'Ember Arc', templateId: 'bsk-ember-arc', imageFile: 'BSK-515-top.png', alt: 'Ember Arc jersey' },
      { name: 'Navy Ember', templateId: 'bsk-navy-ember', imageFile: 'BSK-513-top.png', alt: 'Navy Ember jersey' },
      { name: 'Glacier Edge', templateId: 'bsk-glacier-edge', imageFile: 'BSK-228-top.png', alt: 'Glacier Edge jersey' },
      { name: 'Thunderline', templateId: 'bsk-thunderline', imageFile: 'BSK-251-top.png', alt: 'Thunderline jersey' },
    ],
  },
  {
    sport: 'Football',
    headingPrefix: 'POPULAR FOOTBALL',
    shortLabel: 'FOOTBALL',
    viewAllLabel: 'View all football →',
    cards: [
      { name: 'Ironstrike', templateId: 'fb-ironstrike', imageFile: 'FBL-213-top.png', alt: 'Ironstrike jersey' },
      { name: 'Midnight', templateId: 'fb-midnight', imageFile: 'FBL-209-top.png', alt: 'Midnight jersey' },
      { name: 'Maroon Blitz', templateId: 'fb-maroon-blitz', imageFile: 'FBL-210-top.png', alt: 'Maroon Blitz jersey' },
      { name: 'Sandstorm', templateId: 'fb-sandstorm', imageFile: 'FBL-218-top.png', alt: 'Sandstorm jersey' },
    ],
  },
  {
    sport: 'Baseball',
    headingPrefix: 'POPULAR BASEBALL',
    shortLabel: 'BASEBALL',
    viewAllLabel: 'View all baseball →',
    cards: [
      { name: 'Emerald Edge', templateId: 'bsb-emerald-edge', imageFile: 'BSB-211-top.png', alt: 'Emerald Edge jersey' },
      { name: 'Onyx Fury', templateId: 'bsb-onyx-fury', imageFile: 'BSB-214-top.png', alt: 'Onyx Fury jersey' },
      { name: 'Sapphire Storm', templateId: 'bsb-sapphire-storm', imageFile: 'BSB-221-top.png', alt: 'Sapphire Storm jersey' },
      { name: 'Azure Force', templateId: 'bsb-azure-force', imageFile: 'BSB-225-top.png', alt: 'Azure Force jersey' },
    ],
  },
  {
    sport: 'Cheerleading',
    headingPrefix: 'POPULAR CHEER',
    shortLabel: 'CHEER',
    viewAllLabel: 'View all cheer →',
    cards: [
      { name: 'Bears', templateId: 'chr-bears', imageFile: 'CHEER-953-top.png', alt: 'Bears cheer uniform' },
      { name: 'Bucs', templateId: 'chr-bucs', imageFile: 'CHEER-954-top.png', alt: 'Bucs cheer uniform' },
      { name: 'Sharks', templateId: 'chr-sharks', imageFile: 'CHEER-956-top.png', alt: 'Sharks cheer uniform' },
      { name: 'Rays', templateId: 'chr-rays', imageFile: 'CHEER-957-top.png', alt: 'Rays cheer uniform' },
    ],
  },
  {
    sport: 'Soccer',
    headingPrefix: 'POPULAR SOCCER',
    shortLabel: 'SOCCER',
    viewAllLabel: 'View all soccer →',
    cards: [
      { name: 'Bluewave', templateId: 'soc-bluewave', imageFile: 'SOC-009-top.png', alt: 'Bluewave soccer jersey' },
      { name: 'Crimson Maze', templateId: 'soc-crimson-maze', imageFile: 'SOC-005-top.png', alt: 'Crimson Maze soccer jersey' },
      { name: 'Eclipse', templateId: 'soc-eclipse', imageFile: 'SOC-006-top.png', alt: 'Eclipse soccer jersey' },
      { name: 'Patriot', templateId: 'soc-patriot', imageFile: 'SOC-001-top.png', alt: 'Patriot soccer jersey' },
    ],
  },
  {
    sport: 'Flag Football',
    headingPrefix: 'POPULAR FLAG FOOTBALL',
    shortLabel: 'FLAG FOOTBALL',
    viewAllLabel: 'View all flag football →',
    cards: [
      { name: 'Copper Blaze', templateId: 'flg-copper-blaze', imageFile: 'FLG-512-top.png', alt: 'Copper Blaze flag football jersey' },
      { name: 'Glacier Edge', templateId: 'flg-glacier-edge', imageFile: 'FLG-510-top.png', alt: 'Glacier Edge flag football jersey' },
      { name: 'Aqua Force', templateId: 'flg-aqua-force', imageFile: 'FLG-505-top.png', alt: 'Aqua Force flag football jersey' },
      { name: 'Midnight Volt', templateId: 'flg-midnight-volt', imageFile: 'FLG-211-top.png', alt: 'Midnight Volt flag football jersey' },
    ],
  },
];

export function DesignDraftboardPage({
  skus,
  onStartDesign,
  onOpenQuote,
  onNavigate,
}: DesignDraftboardPageProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [videoOpen]);

  return (
    <div className="bg-white text-[#16130F]">
      {/* Hero */}
      <section
        className="bg-gradient-to-b from-white to-[#faf8f5]"
        aria-label="Allen Draftboard Hero"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-9 pt-10 sm:pt-[54px] pb-6 sm:pb-[18px] grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-7 lg:gap-10 items-center">
          <div>
            <div className="text-[#D71C24] font-bold text-[13px] tracking-[0.24em] uppercase mb-3.5 text-left">
              Allen Draftboard
            </div>
            <h1 className="font-display uppercase tracking-[-0.02em] text-[#16130F] text-[2.2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[0.98]">
              DESIGN THE UNIFORM YOUR TEAM WILL BE{' '}
              <em className="text-[#D71C24] not-italic">PROUD</em> TO WEAR.
            </h1>
            <p className="text-[#4b463f] text-base sm:text-[18px] leading-[1.5] mt-[18px] max-w-[44ch]">
              Start from hundreds of proven Allen designs, make any of them your own in your exact
              team colors, and our in-house designer turns your final pick into the real thing.
            </p>
            <div className="flex flex-wrap gap-3.5 mt-7">
              <button
                type="button"
                onClick={() => onStartDesign()}
                className="bg-[#D71C24] hover:bg-[#B8151C] text-white font-bold text-[15px] tracking-[0.05em] uppercase px-[26px] py-[15px] inline-flex items-center gap-[9px] cursor-pointer transition-colors"
              >
                Start designing →
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote('Basketball')}
                className="border-[1.5px] border-[#cfc7bd] hover:border-[#16130F] bg-white text-[#16130F] font-bold text-[15px] tracking-[0.05em] uppercase px-[26px] py-[15px] inline-flex items-center gap-[9px] cursor-pointer transition-colors"
              >
                Talk to Allen
              </button>
            </div>
          </div>

          <div className="relative border border-[#e7e1d8] rounded-[14px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.13)] bg-white">
            <img
              src="/src/assets/design-cards/hero-builder.png"
              alt="Allen Draftboard uniform builder"
              className="block w-full h-auto"
            />
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label="Watch how it works"
              className="group absolute inset-0 w-full flex items-center justify-center bg-[#100e0b]/16 hover:bg-[#100e0b]/28 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 bg-white/95 text-[#16130F] font-bold text-[14px] tracking-[0.04em] uppercase px-5 py-3 rounded-[40px] shadow-sm">
                <span className="text-[#D71C24] flex items-center">
                  <DraftboardPlayCircleSvg />
                </span>
                <span>Watch how it works</span>
              </span>
            </button>
          </div>
        </div>

        {/* Trust Bar */}
        <div className="border-t border-b border-[#e7e1d8] bg-white mt-4 sm:mt-6">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-9 py-[26px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-[26px]">
            <div className="flex items-center gap-[13px]">
              <div className="text-[#16130F]">
                <DraftboardTrophySvg />
              </div>
              <div>
                <b className="block font-bold text-[14px] tracking-[0.02em] text-[#16130F]">
                  20+ YEARS
                </b>
                <span className="block text-[#6b645c] text-[13px] mt-0.5">
                  Family-owned since 2004
                </span>
              </div>
            </div>

            <div className="flex items-center gap-[13px]">
              <div className="text-[#16130F]">
                <DraftboardUsersSvg />
              </div>
              <div>
                <b className="block font-bold text-[14px] tracking-[0.02em] text-[#16130F]">
                  SCHOOLS, CLUBS &amp; LEAGUES
                </b>
                <span className="block text-[#6b645c] text-[13px] mt-0.5">
                  Trusted at every level
                </span>
              </div>
            </div>

            <div className="flex items-center gap-[13px]">
              <div className="text-[#16130F]">
                <DraftboardSparkSvg />
              </div>
              <div>
                <b className="block font-bold text-[14px] tracking-[0.02em] text-[#16130F]">
                  IN-HOUSE DESIGN
                </b>
                <span className="block text-[#6b645c] text-[13px] mt-0.5">
                  Hundreds of original designs
                </span>
              </div>
            </div>

            <div className="flex items-center gap-[13px]">
              <div className="text-[#16130F]">
                <DraftboardShieldCheckSvg />
              </div>
              <div>
                <b className="block font-bold text-[14px] tracking-[0.02em] text-[#16130F]">
                  SDVOSB
                </b>
                <span className="block text-[#6b645c] text-[13px] mt-0.5">
                  Veteran-Owned &amp; Family-Owned
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="bg-[#f6f4f1]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-9 py-[46px] pb-[52px]">
          <div className="text-[#D71C24] font-bold text-[13px] tracking-[0.24em] uppercase text-center">
            How it works
          </div>
          <p className="text-center text-[#6b645c] text-base max-w-[60ch] mx-auto mt-3 leading-[1.5]">
            Pick from hundreds of designs and make any of them your own, in your exact team colors.
            Try as many looks as you like. We turn your final pick into the real thing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-[34px]">
            <div className="text-center px-1.5">
              <div className="font-display text-[30px] text-[#d8d0c5] leading-none">1</div>
              <div className="w-[54px] h-[54px] border-[1.6px] border-[#16130F] rounded-full flex items-center justify-center mx-auto mt-2.5 mb-3.5 text-[#16130F]">
                <DraftboardJerseyIconSvg size={24} strokeWidth={1.6} />
              </div>
              <h4 className="font-bold text-[16px] mb-1.5 uppercase tracking-[-0.01em] text-[#16130F]">
                Start from hundreds of designs
              </h4>
              <p className="text-[13.5px] text-[#6b645c] leading-[1.5]">
                Browse hundreds of proven Allen designs, created in-house and ranked by what teams
                order most. Switch between any of them as much as you like.
              </p>
            </div>

            <div className="text-center px-1.5">
              <div className="font-display text-[30px] text-[#d8d0c5] leading-none">2</div>
              <div className="w-[54px] h-[54px] border-[1.6px] border-[#16130F] rounded-full flex items-center justify-center mx-auto mt-2.5 mb-3.5 text-[#16130F]">
                <DraftboardDropletSvg />
              </div>
              <h4 className="font-bold text-[16px] mb-1.5 uppercase tracking-[-0.01em] text-[#16130F]">
                Make it your team’s
              </h4>
              <p className="text-[13.5px] text-[#6b645c] leading-[1.5]">
                Drop in your exact team colors and watch every part update live, then add gradients
                and patterns for a look that is unmistakably yours.
              </p>
            </div>

            <div className="text-center px-1.5">
              <div className="font-display text-[30px] text-[#d8d0c5] leading-none">3</div>
              <div className="w-[54px] h-[54px] border-[1.6px] border-[#16130F] rounded-full flex items-center justify-center mx-auto mt-2.5 mb-3.5 text-[#16130F]">
                <DraftboardUploadSvg />
              </div>
              <h4 className="font-bold text-[16px] mb-1.5 uppercase tracking-[-0.01em] text-[#16130F]">
                Add your identity
              </h4>
              <p className="text-[13.5px] text-[#6b645c] leading-[1.5]">
                Add your team name, numbers, and fonts. For a logo, pick one: use one of ours, ghost
                it into the design, or upload your own.
              </p>
            </div>

            <div className="text-center px-1.5">
              <div className="font-display text-[30px] text-[#d8d0c5] leading-none">4</div>
              <div className="w-[54px] h-[54px] border-[1.6px] border-[#16130F] rounded-full flex items-center justify-center mx-auto mt-2.5 mb-3.5 text-[#16130F]">
                <DraftboardClipboardCheckSvg />
              </div>
              <h4 className="font-bold text-[16px] mb-1.5 uppercase tracking-[-0.01em] text-[#16130F]">
                Save, share, and order
              </h4>
              <p className="text-[13.5px] text-[#6b645c] leading-[1.5]">
                Save your design, share it with your team, and send it to us. Our designer turns it
                into a production ready uniform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Start With A Design */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-9 pt-[50px] pb-5">
        <div className="text-[#D71C24] font-bold text-[13px] tracking-[0.24em] uppercase text-center mb-3">
          Start with a design
        </div>

        {STARTING_GROUPS.map((group) => {
          const skuId = skus.find((s) => s.sport === group.sport)?.id;
          return (
            <section key={group.sport} className="pt-3.5 pb-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-[18px]">
                <h3 className="font-display uppercase tracking-[-0.02em] text-[1.3rem] sm:text-[1.75rem] text-[#16130F]">
                  {group.headingPrefix}
                  <span className="font-sans font-semibold text-[12px] tracking-[0.16em] text-[#6b645c] ml-2">
                    STARTING POINTS
                  </span>
                </h3>
                <button
                  type="button"
                  onClick={() => onStartDesign(group.sport, skuId)}
                  className="text-[#D71C24] font-bold text-[14px] hover:underline cursor-pointer"
                >
                  {group.viewAllLabel}
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-[18px]">
                {group.cards.map((card) => (
                  <button
                    key={card.templateId}
                    type="button"
                    onClick={() => onStartDesign(group.sport, skuId, card.templateId)}
                    className="group flex flex-col text-left cursor-pointer"
                  >
                    <div className="w-full aspect-square bg-[#f3f1ed] border border-[#e7e1d8] rounded-[12px] flex items-center justify-center p-2 transition-all duration-150 group-hover:-translate-y-[3px] group-hover:shadow-[0_14px_30px_rgba(0,0,0,0.14)] group-hover:border-[#d8cfc3]">
                      <img
                        src={`/src/assets/design-cards/${card.imageFile}`}
                        alt={card.alt}
                        className="block max-h-[99%] max-w-[99%] object-contain"
                      />
                    </div>
                    <div className="font-display text-[14px] uppercase tracking-[-0.01em] mt-3 mb-2 mx-0.5 leading-[1.05] text-[#16130F]">
                      {card.name}
                    </div>
                    <div className="mt-auto w-full text-center border-[1.4px] border-[#16130F] rounded-[7px] py-[10px] px-1.5 font-bold text-[12.5px] tracking-[0.01em] text-[#16130F] group-hover:bg-[#16130F] group-hover:text-white transition-colors">
                      Customize this design
                    </div>
                  </button>
                ))}

                {/* 5th Card: See them all */}
                <button
                  type="button"
                  onClick={() => onStartDesign(group.sport, skuId)}
                  className="group flex flex-col text-left cursor-pointer"
                >
                  <div className="w-full aspect-square bg-[#f3f1ed] border border-[#e7e1d8] rounded-[12px] flex flex-col items-center justify-center gap-2 p-2 text-[#b8afa2] transition-all duration-150 group-hover:-translate-y-[3px] group-hover:shadow-[0_14px_30px_rgba(0,0,0,0.14)] group-hover:border-[#d8cfc3]">
                    <DraftboardJerseyIconSvg size={42} strokeWidth={1.4} />
                    <span className="font-semibold text-[12px] tracking-[0.04em] text-[#6b645c]">
                      See them all
                    </span>
                  </div>
                  <div className="font-display text-[14px] uppercase tracking-[-0.01em] mt-3 mb-2 mx-0.5 leading-[1.05] text-[#16130F]">
                    VIEW ALL {group.shortLabel}
                  </div>
                  <div className="mt-auto w-full text-center border-[1.4px] border-[#e7e1d8] rounded-[7px] py-[10px] px-1.5 font-semibold text-[12.5px] tracking-[0.01em] text-[#6b645c] group-hover:bg-white group-hover:text-[#16130F] group-hover:border-[#16130F] transition-colors">
                    Browse the full library
                  </div>
                </button>
              </div>
            </section>
          );
        })}
      </section>

      {/* Consultation Strip */}
      <section className="bg-white border-t border-[#e7e1d8]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-9 py-[38px] flex items-center gap-[22px] flex-wrap">
          <div className="w-16 h-16 rounded-full bg-[#f6f4f1] flex items-center justify-center text-[#D71C24] shrink-0">
            <DraftboardHeadsetSvg />
          </div>
          <div className="flex-1 min-w-[240px]">
            <h3 className="font-display text-[1.35rem] uppercase tracking-[-0.02em] text-[#16130F]">
              Not sure where to start?
            </h3>
            <p className="mt-1.5 text-[#6b645c] text-[15px] max-w-[54ch]">
              Our team can help you find the right look for your team, answer questions, and walk
              you through the process.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenQuote('Basketball')}
            className="bg-[#D71C24] hover:bg-[#B8151C] text-white font-bold text-[15px] tracking-[0.05em] uppercase px-[26px] py-[15px] inline-flex items-center gap-[9px] cursor-pointer transition-colors"
          >
            Talk to Allen →
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#f6f4f1] border-t border-[#e7e1d8]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-9 pt-[42px] pb-[56px]">
          <div className="text-[#D71C24] font-bold text-[13px] tracking-[0.24em] uppercase text-center mb-3">
            FAQ
          </div>

          <div className="mt-4">
            <details className="group border-b border-[#e7e1d8] py-4 px-1">
              <summary className="font-bold text-base cursor-pointer list-none flex justify-between items-center gap-5 text-[#16130F] [&::-webkit-details-marker]:hidden">
                <span>What is the Draftboard?</span>
                <span className="text-[#D71C24] text-[22px] font-bold leading-none shrink-0 group-open:hidden">
                  +
                </span>
                <span className="text-[#D71C24] text-[22px] font-bold leading-none shrink-0 hidden group-open:inline">
                  −
                </span>
              </summary>
              <p className="mt-3 mb-0.5 text-[#6b645c] text-[15px] leading-[1.65]">
                The Allen Draftboard is our online uniform builder, and one of the most complete in
                team sports. Every design in it was created by our own in-house designer, refined
                over more than twenty years on the field, and proven as a genuine best seller, and
                we are adding new ones all the time. In just a few minutes, you can put together a
                clear, shareable look at your team’s uniform. Then, when you are ready, that same
                designer takes what you built and turns it into a high resolution, production ready
                file, the blueprint we use to make the actual uniform your team will wear.
              </p>
            </details>

            <details className="group border-b border-[#e7e1d8] py-4 px-1">
              <summary className="font-bold text-base cursor-pointer list-none flex justify-between items-center gap-5 text-[#16130F] [&::-webkit-details-marker]:hidden">
                <span>How long does it take to design?</span>
                <span className="text-[#D71C24] text-[22px] font-bold leading-none shrink-0 group-open:hidden">
                  +
                </span>
                <span className="text-[#D71C24] text-[22px] font-bold leading-none shrink-0 hidden group-open:inline">
                  −
                </span>
              </summary>
              <p className="mt-3 mb-0.5 text-[#6b645c] text-[15px] leading-[1.65]">
                As little as a few seconds. Every design opens fully styled in a complete, ready to
                go look, with the fonts and details already set for you, so if one feels right the
                moment you see it, you are done. And because everything updates the instant you
                touch it, you can just as easily settle in and play, swapping colors, patterns, and
                styles until it is exactly your team. There is no clock either way.
              </p>
            </details>

            <details className="group border-b border-[#e7e1d8] py-4 px-1">
              <summary className="font-bold text-base cursor-pointer list-none flex justify-between items-center gap-5 text-[#16130F] [&::-webkit-details-marker]:hidden">
                <span>Can I save, share, and order my design?</span>
                <span className="text-[#D71C24] text-[22px] font-bold leading-none shrink-0 group-open:hidden">
                  +
                </span>
                <span className="text-[#D71C24] text-[22px] font-bold leading-none shrink-0 hidden group-open:inline">
                  −
                </span>
              </summary>
              <p className="mt-3 mb-0.5 text-[#6b645c] text-[15px] leading-[1.65]">
                Yes to all three. Save your design and come back to it anytime, share it with your
                coaches and team, and send it to us to order. Your saved design goes straight to
                your Allen rep, who confirms the details, pricing, and timeline. Most team orders
                ship in about 3 to 4 weeks once the design is approved.
              </p>
            </details>

            <details className="group border-b border-[#e7e1d8] py-4 px-1">
              <summary className="font-bold text-base cursor-pointer list-none flex justify-between items-center gap-5 text-[#16130F] [&::-webkit-details-marker]:hidden">
                <span>Do you have size charts?</span>
                <span className="text-[#D71C24] text-[22px] font-bold leading-none shrink-0 group-open:hidden">
                  +
                </span>
                <span className="text-[#D71C24] text-[22px] font-bold leading-none shrink-0 hidden group-open:inline">
                  −
                </span>
              </summary>
              <p className="mt-3 mb-0.5 text-[#6b645c] text-[15px] leading-[1.65]">
                Yes. Size charts are available for every product.{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('size-charts')}
                  className="text-[#D71C24] font-bold hover:underline cursor-pointer"
                >
                  View the size charts
                </button>
                .
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Builder Tutorial Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-label="How the Allen Draftboard works"
        >
          <div
            onClick={() => setVideoOpen(false)}
            className="absolute inset-0 bg-[#100e0b]/84"
          />
          <div className="relative w-full max-w-[960px] bg-black rounded-[12px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close"
              className="absolute top-2 right-3 z-10 bg-black/55 hover:bg-black/80 text-white text-2xl leading-none w-[38px] h-[38px] rounded-full flex items-center justify-center cursor-pointer"
            >
              ×
            </button>
            <div className="aspect-[1280/800] bg-black">
              <video
                src="/src/assets/design-cards/builder-tutorial.mp4"
                poster="/src/assets/design-cards/builder-tutorial-poster.jpg"
                controls
                autoPlay
                playsInline
                preload="auto"
                className="w-full h-full block object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
