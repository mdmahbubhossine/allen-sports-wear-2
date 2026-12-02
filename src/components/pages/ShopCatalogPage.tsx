import { DESIGN_TEMPLATES } from '../../lib/builderCatalog';
import { formatCurrency, type InventorySku, type SportName } from '../../lib/domain';
import { BRAND_MEDIA, SPORT_IMAGES } from '../../lib/media';
import type { AppView } from '../../lib/routes';
import { JerseyPreviewSvg } from '../JerseyPreviewSvg';

interface ShopCatalogPageProps {
  skus: InventorySku[];
  onNavigate: (view: AppView, opts?: { sport?: SportName }) => void;
  onStartDesign: (sport?: SportName, skuId?: number, templateId?: string) => void;
  onOpenQuote: (sport?: SportName) => void;
}

const SHOP_BY_SPORT_ROWS: Array<{
  sport: SportName | 'Esports' | 'Wrestling';
  mappedSport: SportName;
  designsCount: number;
  priceFrom: number | null;
  image: string;
}> = [
  { sport: 'Basketball', mappedSport: 'Basketball', designsCount: 100, priceFrom: 69.99, image: SPORT_IMAGES.Basketball },
  { sport: 'Baseball', mappedSport: 'Baseball', designsCount: 37, priceFrom: 79.99, image: SPORT_IMAGES.Baseball },
  { sport: 'Football', mappedSport: 'Football', designsCount: 35, priceFrom: 89.99, image: SPORT_IMAGES.Football },
  { sport: 'Flag Football', mappedSport: 'Flag Football', designsCount: 41, priceFrom: 69.99, image: SPORT_IMAGES['Flag Football'] },
  { sport: 'Soccer', mappedSport: 'Soccer', designsCount: 12, priceFrom: 69.99, image: SPORT_IMAGES.Soccer },
  { sport: 'Softball', mappedSport: 'Softball', designsCount: 12, priceFrom: 79.99, image: SPORT_IMAGES.Softball },
  { sport: 'Cheerleading', mappedSport: 'Cheerleading', designsCount: 20, priceFrom: 69.99, image: SPORT_IMAGES.Cheerleading },
  { sport: 'Volleyball', mappedSport: 'Volleyball', designsCount: 9, priceFrom: 69.99, image: SPORT_IMAGES.Volleyball },
  { sport: 'Esports', mappedSport: 'Soccer', designsCount: 17, priceFrom: null, image: BRAND_MEDIA.teamHuddle },
  { sport: 'Wrestling', mappedSport: 'Football', designsCount: 12, priceFrom: null, image: BRAND_MEDIA.heroAction },
];

const FEATURED_DESIGNS: Array<{
  category: string;
  count: number;
  sport: SportName;
  priceLabel: string;
  items: Array<{ title: string; templateId?: string; main: string; acc1: string; acc2: string; num: string }>;
}> = [
  {
    category: 'Basketball',
    count: 100,
    sport: 'Basketball',
    priceLabel: 'from $69.99 / piece',
    items: [
      { title: 'Vertical Voltage Basketball Uniform', templateId: 'bsk-thunderline', main: '#0C78BD', acc1: '#FFEC00', acc2: '#000000', num: '23' },
      { title: 'Verdant Drive Basketball Uniform', templateId: 'bsk-everguard', main: '#025F52', acc1: '#CCB966', acc2: '#FFFFFF', num: '24' },
      { title: 'Triad Basketball Uniform', templateId: 'bsk-burnt-ember', main: '#EC1C2D', acc1: '#D1D3D4', acc2: '#000000', num: '8' },
      { title: 'Tactical Fade Basketball Uniform', templateId: 'bsk-icy-onyx', main: '#000000', acc1: '#83C7E5', acc2: '#FFFFFF', num: '12' },
    ],
  },
  {
    category: 'Baseball',
    count: 37,
    sport: 'Baseball',
    priceLabel: 'from $79.99 / piece',
    items: [
      { title: 'River Hawk Baseball Uniform', templateId: 'bsb-azure-force', main: '#FFFFFF', acc1: '#0C78BD', acc2: '#20374B', num: '14' },
      { title: 'Phoenix Baseball Uniform', templateId: 'bsb-onyx-fury', main: '#1B1D1C', acc1: '#EC1C2D', acc2: '#FFFFFF', num: '21' },
      { title: 'Gulf Baseball Uniform', templateId: 'bsb-sapphire-storm', main: '#006EAC', acc1: '#FFFFFF', acc2: '#83C7E5', num: '9' },
      { title: 'Granite Rush Baseball Uniform', templateId: 'bsb-pinstripe', main: '#FFFFFF', acc1: '#20374B', acc2: '#C90000', num: '7' },
    ],
  },
  {
    category: 'Football',
    count: 35,
    sport: 'Football',
    priceLabel: 'from $89.99 / piece',
    items: [
      { title: 'Tornapart Football Uniform', templateId: 'fb-ironstrike', main: '#414042', acc1: '#CCB966', acc2: '#000000', num: '52' },
      { title: 'Sandstorm Football Uniform', templateId: 'fb-sandstorm', main: '#DFB795', acc1: '#3D261F', acc2: '#FFFFFF', num: '21' },
      { title: 'Riptide Football Uniform', templateId: 'fb-midnight', main: '#000000', acc1: '#0C78BD', acc2: '#FFFFFF', num: '12' },
      { title: 'Phantom Strike Football Uniform', templateId: 'fb-redzone', main: '#C90000', acc1: '#FFFFFF', acc2: '#000000', num: '88' },
    ],
  },
  {
    category: 'Flag Football',
    count: 41,
    sport: 'Flag Football',
    priceLabel: 'from $69.99 / piece',
    items: [
      { title: 'White Lightning Flag Football Uniform', templateId: 'flg-glacier-edge', main: '#FFFFFF', acc1: '#3B8ACC', acc2: '#20374B', num: '8' },
      { title: 'Violet Force Flag Football Uniform', templateId: 'flg-copper-blaze', main: '#5B138F', acc1: '#FFFFFF', acc2: '#000000', num: '5' },
      { title: 'Royal Shadow Flag Football Uniform', templateId: 'flg-aqua-force', main: '#006EAC', acc1: '#FFFFFF', acc2: '#000000', num: '15' },
      { title: 'Royal Frost Flag Football Uniform', templateId: 'flg-midnight-volt', main: '#000000', acc1: '#C8FF00', acc2: '#FFFFFF', num: '4' },
    ],
  },
  {
    category: 'Soccer',
    count: 12,
    sport: 'Soccer',
    priceLabel: 'from $69.99 / piece',
    items: [
      { title: 'Slate Grid Soccer Uniform', templateId: 'soc-eclipse', main: '#414042', acc1: '#FFFFFF', acc2: '#000000', num: '10' },
      { title: 'Shadowstrike Soccer Uniform', templateId: 'soc-crimson-maze', main: '#C90000', acc1: '#FFFFFF', acc2: '#000000', num: '19' },
      { title: 'Sandstone Soccer Uniform', templateId: 'soc-bluewave', main: '#0C78BD', acc1: '#FFFFFF', acc2: '#20374B', num: '7' },
      { title: 'Patriot Soccer Uniform', templateId: 'soc-patriot', main: '#FFFFFF', acc1: '#20374B', acc2: '#C90000', num: '9' },
    ],
  },
  {
    category: 'Softball',
    count: 12,
    sport: 'Softball',
    priceLabel: 'from $79.99 / piece',
    items: [
      { title: 'Vortex Softball Uniform', templateId: 'sft-vortex', main: '#5B138F', acc1: '#FFFFFF', acc2: '#F794E0', num: '18' },
      { title: 'Violet Wave Softball Uniform', templateId: 'sft-violet-wave', main: '#FFFFFF', acc1: '#5B138F', acc2: '#000000', num: '22' },
      { title: 'Storm Softball Uniform', templateId: 'sft-fastpitch', main: '#000000', acc1: '#FF5500', acc2: '#FFFFFF', num: '11' },
      { title: 'Speckle Classic Softball Uniform', templateId: 'sft-neon-strike', main: '#20374B', acc1: '#C8FF00', acc2: '#FFFFFF', num: '4' },
    ],
  },
  {
    category: 'Cheerleading',
    count: 20,
    sport: 'Cheerleading',
    priceLabel: 'from $69.99 / piece',
    items: [
      { title: 'Zestline Dance Cheerleading Uniform', templateId: 'chr-bears', main: '#20374B', acc1: '#FF5500', acc2: '#FFFFFF', num: '1' },
      { title: 'Viper Flash Dance Cheerleading Uniform', templateId: 'chr-bucs', main: '#C90000', acc1: '#FFFFFF', acc2: '#000000', num: '1' },
      { title: 'Triforce Victory Cheerleading Uniform', templateId: 'chr-sharks', main: '#0DA896', acc1: '#FFFFFF', acc2: '#000000', num: '1' },
      { title: 'Sugar Rush Dance Cheerleading Uniform', templateId: 'chr-rays', main: '#FFFFFF', acc1: '#006EAC', acc2: '#83C7E5', num: '1' },
    ],
  },
  {
    category: 'Volleyball',
    count: 9,
    sport: 'Volleyball',
    priceLabel: 'from $69.99 / piece',
    items: [
      { title: 'Skystrike Volleyball Uniform', templateId: 'vb-skystrike', main: '#83C7E5', acc1: '#20374B', acc2: '#FFFFFF', num: '12' },
      { title: 'Shadow Strike Volleyball Uniform', templateId: 'vb-pink-ace', main: '#414042', acc1: '#E4128E', acc2: '#FFFFFF', num: '24' },
      { title: 'Phantom Surge Volleyball Uniform', templateId: 'vb-storm-blue', main: '#006EAC', acc1: '#FFFFFF', acc2: '#000000', num: '7' },
      { title: 'Patriot Ace Volleyball Uniform', templateId: 'vb-storm-blue', main: '#FFFFFF', acc1: '#20374B', acc2: '#C90000', num: '5' },
    ],
  },
];

export function ShopCatalogPage({
  skus,
  onNavigate,
  onStartDesign,
  onOpenQuote,
}: ShopCatalogPageProps) {
  return (
    <div>
      {/* Header Intro */}
      <section className="bg-white py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            Custom uniform catalog
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-[#16130F] tracking-tight leading-[1.02] max-w-3xl">
            Hundreds of designs. None of them stock.
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-2xl">
            Every Allen uniform is fully custom, built to order in your team’s colors, names, and
            numbers. Browse the looks below. And if none of them is the one, our designers will
            hand make exactly what you picture. Want to talk it through? Call{' '}
            <a href="tel:8776925536" className="font-semibold text-[#16130F] hover:text-[#D71C24]">
              877 MY ALLEN (877-692-5536)
            </a>{' '}
            and a real person who knows uniforms will pick up. Helping your team look the part is
            the best part of our day.
          </p>
        </div>
      </section>

      {/* Shop By Sport */}
      <section className="bg-[#F7F6F4] py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#78716C]">
                Shop by sport
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#16130F]">
                TEN SPORTS. BUILT TO ORDER.
              </h2>
            </div>
            <p className="text-xs text-[#57534E]">
              No payment until your mockup is approved. Free design help on every order.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SHOP_BY_SPORT_ROWS.map((row) => {
              const isPrimarySport = row.sport !== 'Esports' && row.sport !== 'Wrestling';
              const matchingSku = skus.find((s) => s.sport === row.mappedSport);
              return (
                <button
                  key={row.sport}
                  type="button"
                  onClick={() => {
                    if (isPrimarySport) {
                      onNavigate('sport', { sport: row.mappedSport });
                    } else {
                      onOpenQuote(row.mappedSport);
                    }
                  }}
                  className="group text-left bg-white border border-[#E4E2DD] hover:border-[#16130F] rounded-[4px] p-2.5 flex flex-col transition-all cursor-pointer"
                >
                  <div className="aspect-[3/4] w-full bg-[#EAE7E1] rounded-[2px] overflow-hidden">
                    <img
                      src={row.image}
                      alt={`Custom ${row.sport} uniforms by Allen Sportswear`}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-3 pb-1 px-1 space-y-1">
                    <h3 className="font-display text-sm text-[#16130F] group-hover:text-[#D71C24] transition-colors">
                      {row.sport}
                    </h3>
                    <div className="flex items-center justify-between text-[11px] text-[#78716C]">
                      <span>{row.designsCount} designs</span>
                      <span className="font-semibold text-[#D71C24]">
                        {matchingSku
                          ? `${formatCurrency(matchingSku.basePrice)}+`
                          : 'Quote →'}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#16130F] group-hover:text-[#D71C24] pt-0.5">
                      {isPrimarySport ? 'View designs →' : 'Get a quote →'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Design Grids by Sport */}
      <section className="bg-white py-14 sm:py-20 space-y-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-14">
          {FEATURED_DESIGNS.map((group) => {
            const skuId = skus.find((s) => s.sport === group.sport)?.id;
            return (
              <div key={group.category} className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E4E2DD]">
                  <h2 className="font-display text-2xl sm:text-3xl text-[#16130F]">
                    {group.category}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('sport', { sport: group.sport })}
                    className="text-xs font-semibold text-[#D71C24] hover:underline cursor-pointer"
                  >
                    See all {group.count} designs →
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  {group.items.map((item) => {
                    const tpl = DESIGN_TEMPLATES.find((t) => t.id === item.templateId);
                    return (
                      <div
                        key={item.title}
                        className="bg-white border border-[#E4E2DD] hover:border-[#16130F] rounded-[4px] p-3 flex flex-col justify-between gap-3 transition-colors"
                      >
                        <div className="aspect-square bg-[#F7F6F4] rounded-[3px] p-3 flex items-center justify-center">
                          <JerseyPreviewSvg
                            sport={group.sport}
                            design={{
                              designTemplateId: tpl?.id || item.templateId,
                              primaryColor: item.main,
                              secondaryColor: item.acc1,
                              accentColor: item.acc2,
                              pattern: 'Side Velocity',
                              fontStyle: 'BLOCK',
                              teamText: 'ALLEN',
                              textFillColor: item.acc1,
                              textOutlineColor: item.acc2,
                              numberFillColor: item.acc1,
                              numberOutlineColor: item.acc2,
                              includeShorts: true,
                            }}
                            playerNumber={item.num}
                            playerName="ALLEN"
                            side="front"
                            part="jersey"
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <div className="space-y-2">
                          <h3 className="text-xs sm:text-sm font-bold text-[#16130F] leading-snug">
                            {item.title}
                          </h3>
                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#F0EEE9] text-[11px]">
                            <span className="text-[#78716C]">{group.priceLabel}</span>
                            <button
                              type="button"
                              onClick={() =>
                                onStartDesign(group.sport, skuId, item.templateId)
                              }
                              className="font-semibold text-[#D71C24] hover:underline cursor-pointer whitespace-nowrap"
                            >
                              Design this →
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Esports & Wrestling Callout Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                  Esports · 17 designs
                </p>
                <h3 className="font-display text-xl text-[#16130F]">
                  CUSTOM ESPORTS JERSEYS &amp; HOODIES
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E]">
                  Full-sublimation gamertag jerseys, quarter-zips, and match sleeves built to your
                  org palette.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote('Soccer')}
                className="self-start px-4 py-2 bg-[#16130F] hover:bg-[#D71C24] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Get an Esports Quote →
              </button>
            </div>

            <div className="bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] p-6 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                  Wrestling · 12 designs
                </p>
                <h3 className="font-display text-xl text-[#16130F]">
                  CUSTOM SINGLETS &amp; FIGHT SHORTS
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E]">
                  High-compression Stride Lite wrestling singlets (Voltage, Vibe, Valor, Tigerstrike)
                  and warmups made in-house.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote('Football')}
                className="self-start px-4 py-2 bg-[#16130F] hover:bg-[#D71C24] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Get a Wrestling Quote →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
