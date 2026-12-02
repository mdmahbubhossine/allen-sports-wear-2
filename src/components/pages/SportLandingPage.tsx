import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { DESIGN_TEMPLATES } from '../../lib/builderCatalog';
import type { InventorySku, SportName } from '../../lib/domain';
import { BRAND_MEDIA, SPORT_IMAGES } from '../../lib/media';
import type { AppView } from '../../lib/routes';
import { CheckBadgeIcon, PlayTriangleSvg } from '../BrandSvgs';
import { JerseyPreviewSvg } from '../JerseyPreviewSvg';

interface SportLandingPageProps {
  sport: SportName;
  skus: InventorySku[];
  onStartDesign: (sport?: SportName, skuId?: number, templateId?: string) => void;
  onOpenQuote: (sport: SportName) => void;
  onNavigate: (view: AppView, opts?: { sport?: SportName }) => void;
}

const SPORT_META: Record<
  SportName,
  {
    subtitle: string;
    heroCopy: string;
    uniformCount: number;
    jerseyCount: number;
    gearLabel: string;
    gearCount: number;
    packageSummary: string;
    pieces: Array<{ title: string; desc: string }>;
    fromPrice: number;
  }
> = {
  Basketball: {
    subtitle:
      'Home and away basketball uniforms, reversibles, shooting shirts and warmups for your whole team. Shop custom basketball uniforms and custom basketball jerseys, with youth and adult sizes available in the same order.',
    heroCopy: 'BASKETBALL UNIFORMS AND JERSEYS YOUR TEAM WILL WANT TO WEAR.',
    uniformCount: 86,
    jerseyCount: 79,
    gearLabel: 'SHOOTER SHIRTS',
    gearCount: 15,
    packageSummary:
      'Most teams need more than one jersey. We offer fully sublimated jerseys, shorts, reversible basketball uniforms, shooting shirts and warmups so you can order what your program needs in one place.',
    pieces: [
      { title: 'Game jerseys and shorts', desc: 'Sublimated or tackle twill. Your colors, your numbers, your nameplate. Made for 40 games and as many washes.' },
      { title: 'Reversibles', desc: 'Two looks in one garment. Game side for tip-off, practice side for the week. Hold their shape through a full season.' },
      { title: 'Shooting shirts', desc: 'Bench warmup for the tunnel and pregame. Lightweight, matching your primary colors, built for the moment the team walks in together.' },
      { title: 'Full warmup sets', desc: 'Jacket and pant for travel and pregame. Built to match the game jersey exactly because it all comes off the same run.' },
    ],
    fromPrice: 69,
  },
  Football: {
    subtitle:
      'Heavy-duty game jerseys, slotted football pants, practice gear, and sideline warmups engineered for contact. Youth through 4XL cuts mixed in a single order.',
    heroCopy: 'FOOTBALL UNIFORMS BUILT FOR FRIDAY NIGHTS AND EVERY HIT BETWEEN.',
    uniformCount: 35,
    jerseyCount: 35,
    gearLabel: 'PRACTICE & SIDELINE',
    gearCount: 18,
    packageSummary:
      'Game jerseys and slotted pants for every player, produced together so every piece matches. Your exact colors, your logo, and player numbers are part of the base package.',
    pieces: [
      { title: 'Game jerseys', desc: 'Reinforced double-ply yokes and four-way stretch Stride Lite panels built to take tackles all season.' },
      { title: 'Slotted football pants', desc: 'Integrated pad pockets and reinforced belt tunnels cut to match your game jersey palette.' },
      { title: 'Home & away kits', desc: 'Light and dark conference-compliant kits produced side by side with guaranteed color consistency.' },
      { title: 'Coach & fan gear', desc: 'Sideline polos, hoodies, and travel warmups matched from the same dye lot.' },
    ],
    fromPrice: 89,
  },
  Baseball: {
    subtitle:
      'Full-button, two-button, and v-neck custom baseball jerseys paired with elastic or open-bottom pants. Pinstripes, tackle twill numbers, and authentic clubhouse detail.',
    heroCopy: 'CUSTOM BASEBALL UNIFORMS THAT BELONG ON EVERY DIAMOND.',
    uniformCount: 37,
    jerseyCount: 37,
    gearLabel: 'BATTING & WARMUP',
    gearCount: 14,
    packageSummary:
      'From travel clubs to varsity diamonds, get button-up jerseys, piped pants, and pregame pullovers sized from Youth XS through Adult 4XL on one order.',
    pieces: [
      { title: 'Full-button & 2-button jerseys', desc: 'Sublimated pinstripes or classic stitched tackle-twill script across the chest.' },
      { title: 'Custom baseball pants', desc: 'Available in elastic, open-bottom, and knee-high knicker cuts with reinforced knees.' },
      { title: 'Batting cage pullovers', desc: 'Short- and long-sleeve cage tops built on the exact same team artwork.' },
      { title: 'All-Star & tournament sets', desc: 'Fast-turnaround custom kits designed to stand out at weekend brackets.' },
    ],
    fromPrice: 79,
  },
  Soccer: {
    subtitle:
      'Home, away, and keeper kits in breathable Stride Lite performance fabric. Sublimated crests, sponsors, numbers, and standard or sport-fit shorts.',
    heroCopy: 'CUSTOM SOCCER KITS ENGINEERED FOR NINETY MINUTES.',
    uniformCount: 12,
    jerseyCount: 12,
    gearLabel: 'KEEPER & TRAINING',
    gearCount: 10,
    packageSummary:
      'Coordinate your home kit, alternate road jersey, and goalkeeper kit in one shop with moisture-wicking fabric that never weighs players down.',
    pieces: [
      { title: 'Home & away jerseys', desc: 'Lightweight Stride Lite tops with fused crests, player names, and breathable side gussets.' },
      { title: 'Goalkeeper kits', desc: 'Contrasting keeper colorways customized with matching crest and team identity.' },
      { title: 'Standard & sport-fit shorts', desc: 'Multiple inseam cuts across boys, girls, men, and women rosters.' },
      { title: 'Training tops & warmups', desc: 'Travel jackets and warm-up pants for club academy squads.' },
    ],
    fromPrice: 69,
  },
  Volleyball: {
    subtitle:
      'Long-sleeve, short-sleeve, and sleeveless volleyball jerseys paired with high-stretch compression shorts built for diving and full-extension play.',
    heroCopy: 'VOLLEYBALL UNIFORMS DESIGNED FOR EVERY RALLY AND DIG.',
    uniformCount: 9,
    jerseyCount: 9,
    gearLabel: 'LIBERO & SPANDEX',
    gearCount: 8,
    packageSummary:
      'Include contrasting libero jerseys right in your 8-piece minimum order along with coordinated warmups and compression gear.',
    pieces: [
      { title: 'Long, short & sleeveless jerseys', desc: 'Four-way stretch knit that moves cleanly through overhead hits without riding up.' },
      { title: 'Contrasting libero jerseys', desc: 'Built seamlessly into your team order using matching typography and pattern art.' },
      { title: 'Volleyball shorts & spandex', desc: 'Flat-lock seams and comfortable wide waistbands sized from YXS to 4XL.' },
      { title: 'Team warmups', desc: 'Custom bench jackets and joggers matched to club colors.' },
    ],
    fromPrice: 69,
  },
  Softball: {
    subtitle:
      'Fastpitch softball jerseys, racerbacks, and elastic or open-bottom pants with bold colors that never crack, peel, or fade on dirt diamonds.',
    heroCopy: 'FASTPITCH SOFTBALL UNIFORMS BUILT FOR THE DIRT AND THE LIGHTS.',
    uniformCount: 12,
    jerseyCount: 12,
    gearLabel: 'CAGE TOPS & PANTS',
    gearCount: 11,
    packageSummary:
      'Women’s and girls’ softball cuts designed for athletic mobility, paired with matching belted or elastic fastpitch pants.',
    pieces: [
      { title: 'V-neck & button fastpitch jerseys', desc: 'Vibrant full sublimation or tackle twill script with custom player numbers.' },
      { title: 'Fastpitch pants', desc: 'Elastic cropped and open-bottom full-length options built for sliding durability.' },
      { title: 'Pregame pullovers', desc: 'Quarter-zips and shooter shirts matching your club’s crest.' },
      { title: 'Mixed youth & adult sizing', desc: 'Order YXS through 4XL in one consolidated shipment.' },
    ],
    fromPrice: 79,
  },
  Cheerleading: {
    subtitle:
      'Custom shell tops, skirts, bodysuits, one-piece uniforms, bloomers, and sideline warmup jackets tailored to your squad.',
    heroCopy: 'CHEERLEADING UNIFORMS THAT OWN THE SIDELINES AND THE MAT.',
    uniformCount: 20,
    jerseyCount: 20,
    gearLabel: 'WARMUPS & SHELLS',
    gearCount: 12,
    packageSummary:
      'From sideline youth squads to varsity competition teams, order matched shell tops, pleated skirts, liners, and warmup sets in one run.',
    pieces: [
      { title: 'Custom shell tops', desc: 'Clean, athletic-fit sublimation or stitched tackle twill lettering built to stay put.' },
      { title: 'Pleated skirts & bloomers', desc: 'Coordinated trim, side panels, and stretch fit across youth and adult sizes.' },
      { title: 'Long-sleeve bodysuits', desc: 'Comfortable base layers and competition liners matched to your primary shell.' },
      { title: 'Squad warmup sets', desc: 'Travel jackets and pants for competition mornings and Friday nights.' },
    ],
    fromPrice: 69,
  },
  'Flag Football': {
    subtitle:
      'Sleeve and sleeveless custom flag football jerseys, pocketless shorts, and coordinated compression tops for competitive 7v7 and league play.',
    heroCopy: 'FLAG FOOTBALL KITS BUILT FOR SPEED AND SHARP ROUTES.',
    uniformCount: 41,
    jerseyCount: 41,
    gearLabel: '7V7 & COMPRESSION',
    gearCount: 16,
    packageSummary:
      'League-ready pocketless shorts, sleeveless or sleeved jerseys, and matching compression sleeves and tops — youth through adult.',
    pieces: [
      { title: 'Sleeve & sleeveless jerseys', desc: 'Lightweight Stride Lite fabric tailored for speed and effortless flag belt fit.' },
      { title: 'Pocketless flag shorts', desc: 'Competition-compliant standard and sport-fit shorts matching your jersey graphics.' },
      { title: 'Compression tops & leggings', desc: 'Full-sublimated base layers sized cleanly for youth and adult athletes.' },
      { title: 'MOQ 8 flexibility', desc: 'Ideal for 7v7 travel squads, co-ed adult leagues, and youth divisions.' },
    ],
    fromPrice: 69,
  },
};

export function SportLandingPage({
  sport,
  skus,
  onStartDesign,
  onOpenQuote,
  onNavigate,
}: SportLandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const meta = SPORT_META[sport];
  const sportTemplates = DESIGN_TEMPLATES.filter((t) => t.sport === sport);
  const matchingSku = skus.find((s) => s.sport === sport);

  const sportFaqs = [
    {
      q: `What is the minimum order for custom ${sport.toLowerCase()} uniforms?`,
      a: `Our minimum order quantity is 8 uniform sets per design. You can mix youth (YXS–YXL) and adult (S–4XL) sizes in the same order.`,
    },
    {
      q: `How long does production take for ${sport.toLowerCase()} kits?`,
      a: 'Most orders ship in 3 to 4 weeks after final design proof approval and payment confirmation. Ask your rep about rush availability for upcoming tournaments.',
    },
    {
      q: 'Can I preview a real production sample before the full run?',
      a: 'Yes. For team orders we make an actual production garment first and send you detailed photos before running the full roster.',
    },
  ];

  return (
    <div>
      {/* 1. Sport Hero */}
      <section className="relative bg-[#1B1611] text-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-white cursor-pointer"
                >
                  SPORTS
                </button>{' '}
                / {sport.toUpperCase()} · CUSTOM {sport.toUpperCase()} UNIFORMS
              </p>

              <h1 className="font-display text-3xl sm:text-5xl text-white leading-[1.02] tracking-tight">
                {meta.heroCopy}
              </h1>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                {meta.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onStartDesign(sport, matchingSku?.id)}
                  className="px-6 py-3 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
                >
                  Start a design →
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote(sport)}
                  className="px-6 py-3 border border-white/35 hover:border-white text-white text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
                >
                  Get team pricing
                </button>
              </div>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15">
                {[
                  { title: 'Made in our shop', sub: 'Sublimation and twill under one roof' },
                  { title: 'Ships in 3-4 weeks', sub: 'Built to your season date' },
                  { title: 'No payment to start', sub: 'See your design and price first' },
                ].map((badge) => (
                  <div key={badge.title} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#D71C24] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <CheckBadgeIcon size={11} />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">{badge.title}</div>
                      <div className="text-[11px] text-white/70">{badge.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[3/4] max-h-[460px] mx-auto rounded-[4px] overflow-hidden border border-white/15 bg-black/30">
                <img
                  src={SPORT_IMAGES[sport]}
                  alt={`Custom ${sport} uniform by Allen Sportswear`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Design Catalog Rows */}
      <section className="bg-white py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
              Design catalog
            </p>
            <h2 className="font-display text-2xl sm:text-4xl text-[#16130F]">
              START FROM A {sport.toUpperCase()} DESIGN.
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E4E2DD] pb-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#16130F]">
                UNIFORMS ({meta.uniformCount} designs)
              </h3>
              <button
                type="button"
                onClick={() => onStartDesign(sport, matchingSku?.id)}
                className="text-xs font-semibold text-[#D71C24] hover:underline cursor-pointer"
              >
                Open all in Builder →
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {sportTemplates.slice(0, 4).map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => onStartDesign(sport, matchingSku?.id, tpl.id)}
                  className="group text-left bg-white border border-[#E4E2DD] hover:border-[#16130F] rounded-[4px] p-3 transition-all cursor-pointer"
                >
                  <div className="aspect-square bg-[#F7F6F4] rounded-[3px] p-3 mb-2.5 flex items-center justify-center">
                    <JerseyPreviewSvg
                      sport={sport}
                      design={{
                        designTemplateId: tpl.id,
                        primaryColor: tpl.mainColor,
                        secondaryColor: tpl.accent1Color,
                        accentColor: tpl.accent2Color,
                        pattern: 'Side Velocity',
                        fontStyle: 'BLOCK',
                        teamText: 'ALLEN',
                        textFillColor: tpl.accent1Color,
                        textOutlineColor: tpl.accent2Color,
                        numberFillColor: tpl.accent1Color,
                        numberOutlineColor: tpl.accent2Color,
                        includeShorts: true,
                      }}
                      playerNumber={tpl.sampleNumber}
                      playerName="ALLEN"
                      side="front"
                      part="jersey"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="font-bold text-xs sm:text-sm text-[#16130F] group-hover:text-[#D71C24]">
                    {tpl.name}
                  </div>
                  <div className="text-[11px] text-[#78716C]">Uniform · Customize →</div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-xl text-[#16130F]">
                DON’T SEE IT? START FROM SCRATCH.
              </h3>
              <p className="text-xs sm:text-sm text-[#57534E]">
                Bring your colors and we’ll build something nobody else is wearing.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onStartDesign(sport, matchingSku?.id)}
                className="px-5 py-2.5 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Start a design
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote(sport)}
                className="px-5 py-2.5 bg-white border border-[#D4D1CA] hover:border-[#16130F] text-[#16130F] text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Get team pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Who Orders From Allen */}
      <section className="bg-[#F7F6F4] py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
              Who orders from Allen
            </p>
            <h2 className="font-display text-2xl sm:text-4xl text-[#16130F]">
              FROM REC LEAGUES TO COLLEGE PROGRAMS.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'AAU and travel programs',
                body: 'Club teams that need a look as sharp as the competition they are stepping up to face. One rep, one invoice, every player.',
              },
              {
                title: 'High school programs',
                body: 'Athletic departments ordering boys and girls programs in one shot, one invoice. ADs come back every season because the process is simple.',
              },
              {
                title: 'Rec and adult leagues',
                body: 'House leagues that want a real uniform, not a printed t-shirt. MOQ 8 means a small team can afford the full look.',
              },
              {
                title: 'College club and intramural',
                body: 'Club teams and intramurals that need real gear on a real budget. We ship to campuses across all 50 states.',
              },
            ].map((tier) => (
              <div
                key={tier.title}
                className="bg-white border border-[#E4E2DD] rounded-[4px] p-5 space-y-2"
              >
                <h3 className="text-sm font-bold text-[#16130F]">{tier.title}</h3>
                <p className="text-xs text-[#57534E] leading-relaxed">{tier.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Every Piece. One Shop. + Sublimated vs Tackle Twill */}
      <section className="bg-white py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                Custom {sport.toLowerCase()} uniforms
              </p>
              <h2 className="font-display text-2xl sm:text-4xl text-[#16130F]">
                EVERY PIECE. ONE SHOP.
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                {meta.packageSummary} Because everything comes from the same shop on the same run,
                it all matches exactly.
              </p>
              <p className="text-xs font-semibold text-[#16130F] pt-1">
                Full sets from ${meta.fromPrice} per player · MOQ 8 uniforms per order.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {meta.pieces.map((p) => (
                <div
                  key={p.title}
                  className="bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] p-5 space-y-1.5"
                >
                  <h3 className="text-sm font-bold text-[#16130F]">{p.title}</h3>
                  <p className="text-xs text-[#57534E] leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-[#E4E2DD] space-y-5">
            <h3 className="font-display text-xl text-[#16130F]">
              Sublimated or tackle twill: which do you choose?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D71C24]">
                  SUBLIMATED
                </div>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  All-over color and graphics printed into the fabric. Lightweight, no cracking or
                  peeling, unlimited design freedom. Great for bold designs, gradients, and patterns
                  across the whole jersey.
                </p>
              </div>
              <div className="p-6 bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#16130F]">
                  TACKLE TWILL
                </div>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  The classic stitched-on number schools and colleges have used for decades. Heavier
                  and textural, it ages well and reads as traditional. Your rep helps you choose on
                  the first call.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Production Sample & Box Reveal */}
      <section className="bg-[#1B1611] text-white py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
              <span className="w-6 h-6 rounded-full bg-[#D71C24] flex items-center justify-center">
                <PlayTriangleSvg size={12} className="ml-0.5 text-white" />
              </span>
              <span>After you order · Dress the champions</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl text-white leading-[1.06]">
              SEE YOUR PRODUCTION SAMPLE BEFORE THE FULL RUN.
            </h2>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              Once you order, we make your actual jersey and send you photos of it, so there are no
              surprises on delivery day. If anything is off, your rep adjusts and resamples before
              the full run ships in 3-4 weeks.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onStartDesign(sport, matchingSku?.id)}
                className="px-5 py-2.5 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Start {sport} design →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('how-it-works')}
                className="px-5 py-2.5 border border-white/30 hover:border-white text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                How our process works
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-[4px] overflow-hidden border border-white/15">
              <img
                src={BRAND_MEDIA.sampleJersey}
                alt="Allen Sportswear production sample finished jersey"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sport FAQs */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl text-[#16130F]">
            {sport} Uniform FAQs
          </h2>
          <div className="divide-y divide-[#E4E2DD] border-y border-[#E4E2DD]">
            {sportFaqs.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[#16130F]">
                      {item.q}
                    </span>
                    {open ? (
                      <Minus className="w-4 h-4 text-[#D71C24] shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#78716C] shrink-0" />
                    )}
                  </button>
                  {open && (
                    <p className="pb-4 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
