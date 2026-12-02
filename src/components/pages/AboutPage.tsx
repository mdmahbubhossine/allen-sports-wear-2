import type { SportName } from '../../lib/domain';
import { BRAND_MEDIA } from '../../lib/media';
import { CheckBadgeIcon } from '../BrandSvgs';

interface AboutPageProps {
  onStartDesign: (sport?: SportName) => void;
  onOpenQuote: (sport?: SportName) => void;
}

const TIMELINE_EVENTS = [
  {
    year: '2004',
    title: 'IT STARTED IN A KITCHEN.',
    body: 'Allen Sportswear began in 2004 as a one-woman shop run from a family kitchen. Custom team uniforms, made to order, one program at a time. The same hands-on standard still runs the shop today.',
    quote: '“We started the same place a lot of our teams do. Small, all in, and building something real.”',
  },
  {
    year: '2006',
    title: 'INCORPORATED IN FLORIDA.',
    body: 'Two years in, the kitchen operation became an official Florida company. Family-owned, and built to give every program the uniform their season deserves.',
    quote: '“Great teams are built season by season. We have been there from the beginning.”',
  },
  {
    year: '2007',
    title: 'A JERSEY IN THE HALL OF FAME.',
    body: 'One of our custom basketball jerseys made it to the Basketball Hall of Fame in Springfield, Massachusetts. That same year, Allen uniforms appeared in Converse’s Dwyane Wade “All In” national ad campaign.',
  },
  {
    year: '2009',
    title: 'ESPN MAGAZINE. WE DRESSED THE AD.',
    body: 'November 2009: a Converse and ESPN Magazine national ad featured youth basketball players in Allen Sportswear uniforms. That same year, the UCF Intramural Flag Football Club won the national championship in our uniforms.',
  },
  {
    year: '2010',
    title: 'U.S. NAVY FOOTBALL. ITALY.',
    body: 'A U.S. Navy football team played in Italy wearing Allen Sportswear uniforms, November 2010. When a coach trusts us with that assignment, we do not take it lightly.',
  },
  {
    year: '2011',
    title: 'ESPN RISE COVER. THE UNIFORM WAS OURS.',
    body: 'Taryn Griffey, daughter of Baseball Hall of Famer Ken Griffey Jr., appeared on the cover of ESPN RISE magazine Summer 2011 wearing an Allen Sportswear Panthers uniform.',
  },
  {
    year: '2012',
    title: 'ALL-STAR TEAMS. DRESS THE CHAMPIONS.',
    body: 'By 2012 we were outfitting All-Star baseball programs and had launched Dress the Champions, our program to back the teams still building toward their next level.',
    quote: 'Sean Ruff, HS Athletic Director: “Discovered them back in 2012 … they were the only manufacturer able to turn around order in 3 weeks from inquiry.”',
  },
  {
    year: '2014',
    title: 'HOLLYWOOD CALLED. WE SUITED THEM UP.',
    body: 'In 2014, Eleague Productions, formerly the NBA Entertainment League, ordered their uniforms from Allen Sportswear—outfitting an entertainment league featuring Justin Timberlake, Kevin Hart, Snoop Dogg, Adam Sandler, and Jamie Foxx.',
  },
  {
    year: '2015',
    title: 'NATIONAL COURTS. DEW NBA 3X.',
    body: 'Allen became the official uniform supplier for the Dew NBA 3X program, the Mountain Dew and NBA co-branded 3-on-3 circuit from Arizona to Florida.',
  },
  {
    year: '2020',
    title: 'WHEN THE GAMES STOPPED, WE KEPT WORKING.',
    body: 'When every season paused, we applied our sublimation manufacturing to build the Allen 3PLY Essentials Mask for VA hospitals, district attorney offices, and medical universities.',
    quote: '“A manufacturing shop serves the community it is built in. We did not need a pandemic to tell us that.”',
  },
  {
    year: '2023',
    title: 'THE BIG SCREEN. CHAMPIONS.',
    body: 'In 2023, the feature film Champions, starring Woody Harrelson, took the court in Allen Sportswear uniforms.',
  },
  {
    year: '2026',
    title: 'STILL FAMILY-OWNED. STILL IN THE SHOP.',
    body: 'The team has grown. The process is faster. The craftsmanship is the same. Programs that ordered in 2012 are still ordering. 7,000+ teams outfitted across all 50 states.',
  },
];

export function AboutPage({ onStartDesign, onOpenQuote }: AboutPageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1B1611] text-white py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
              The team behind your team
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-white leading-[1.02]">
              TWO DECADES OF DRESSING CHAMPIONS.
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Family-owned since 2004. SDVOSB certified. Built on the belief that every team
              deserves to look like they belong, from day one.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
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
                className="px-6 py-3 border border-white/35 hover:border-white text-white text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
              >
                GET TEAM PRICING
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'Founded 2004', sub: 'Family-owned the whole way' },
              { title: 'SDVOSB Certified', sub: 'Service Disabled Veteran Owned' },
              { title: 'Family-Owned', sub: 'Florida-based small business' },
              { title: 'In-house manufacturing', sub: 'Sublimation and twill under one roof' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#D71C24] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <CheckBadgeIcon size={11} />
                </span>
                <div>
                  <div className="text-xs font-bold text-white">{item.title}</div>
                  <div className="text-[11px] text-white/70">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Started + What We Believe */}
      <section className="bg-white py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                How it started
              </p>
              <h2 className="font-display text-2xl sm:text-4xl text-[#16130F]">
                BUILT FOR THE TEAMS ON THEIR WAY UP.
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                We started with small clubs and local programs. Teams on their way up. Programs
                building something real, season by season. We gave them uniforms that made them
                look like they belonged. Many are still with us, season after season. The work is
                the same in 2026 as it was in 2004.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-[4px] overflow-hidden border border-[#E4E2DD]">
                <img
                  src={BRAND_MEDIA.teamHuddle}
                  alt="Youth basketball team in custom Allen Sportswear uniforms"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                What we believe
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#16130F]">
                WHAT TWENTY YEARS TAUGHT US.
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  title: 'The reveal is the product.',
                  body: 'The moment a team tears open the box and loses it, that is what we are really making. Everything we do serves that moment.',
                },
                {
                  title: 'Quality is the default, not an upsell.',
                  body: 'One high-end material, built to our own spec. You do not have to be an expert to get the good stuff.',
                },
                {
                  title: 'Relationships are the asset.',
                  body: 'Programs reorder with us season after season. Twenty years of that, and we never take a long account for granted.',
                },
                {
                  title: 'Reliable beats flashy.',
                  body: 'On time, fits right, never embarrasses you in front of the parents. That is the whole job.',
                },
              ].map((val) => (
                <div
                  key={val.title}
                  className="bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] p-5 space-y-2"
                >
                  <h3 className="text-sm font-bold text-[#16130F]">{val.title}</h3>
                  <p className="text-xs text-[#57534E] leading-relaxed">{val.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2004–2026 Timeline */}
      <section className="bg-[#F7F6F4] py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
              The record
            </p>
            <h2 className="font-display text-2xl sm:text-4xl text-[#16130F]">
              TWENTY SEASONS. EVERY RECEIPT.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TIMELINE_EVENTS.map((ev) => (
              <div
                key={`${ev.year}-${ev.title}`}
                className="bg-white border border-[#E4E2DD] rounded-[4px] p-6 space-y-2.5"
              >
                <div className="font-mono text-xs font-bold text-[#D71C24]">{ev.year}</div>
                <h3 className="font-display text-base text-[#16130F]">{ev.title}</h3>
                <p className="text-xs text-[#57534E] leading-relaxed">{ev.body}</p>
                {ev.quote && (
                  <p className="text-xs font-serif-italic text-[#44403C] border-l-2 border-[#D71C24] pl-3 pt-1">
                    {ev.quote}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7,000+ Teams & Craft CTA */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            Twenty seasons in
          </p>
          <h2 className="font-display text-3xl sm:text-5xl text-[#16130F]">
            7,000+ TEAMS. ALL 50 STATES.
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed max-w-2xl mx-auto">
            Not a factory handoff. Not a print-on-demand drop-ship. Sublimation, tackle twill,
            cut-and-sew, and hand-finishing all happen in one shop. One person owns your order from
            first design to final delivery.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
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
      </section>
    </div>
  );
}
