import { ArrowLeft, BookOpen } from 'lucide-react';
import { useState } from 'react';
import type { SportName } from '../../lib/domain';

interface TheHuddlePageProps {
  onStartDesign: (sport?: SportName) => void;
  onOpenQuote: (sport?: SportName) => void;
}

interface HuddleArticle {
  slug: string;
  date: string;
  author: string;
  title: string;
  category: string;
  excerpt: string;
  paragraphs: string[];
}

const HUDDLE_ARTICLES: HuddleArticle[] = [
  {
    slug: 'custom-football-uniform-team-packages',
    date: 'JULY 24, 2026',
    author: 'Todd Marinshaw',
    title: 'WHAT A CUSTOM FOOTBALL UNIFORM PACKAGE ACTUALLY INCLUDES (FROM A SHOP THAT ONCE SHIPPED TO ITALY)',
    category: 'Uniform Planning',
    excerpt:
      'In November 2010, a U.S. Navy football team took the field in Italy wearing uniforms from our shop. Different continent, same problem every coach has: a roster of players in different sizes, a hard date on the calendar, and one shot at showing up looking like a team.',
    paragraphs: [
      'In November 2010, a U.S. Navy football team took the field in Italy wearing uniforms from our shop. Different continent, same problem every coach has: a roster of players in different sizes, a hard date on the calendar, and one shot at showing up looking like a team.',
      'Most of the 7,000-plus team orders we have produced since 2004 look more like this: it is July, you have 38 kids signed up, your opener is the first Friday after Labor Day, and the league approved a budget number that is not moving. What you need to know is what a uniform package actually covers, what costs extra, and whether it can genuinely arrive before that Friday.',
      'WHAT A STANDARD PACKAGE INCLUDES: Game jersey and pants for every player, produced together so every piece matches. Your exact colors, your logo, and player numbers are part of the base package, along with individual sizing across the roster. Integrated jersey-and-pants combos, where both pieces are produced as one matched set, are a popular option for teams that want one clean look.',
      'SUBLIMATED OR TACKLE TWILL: The Navy team’s uniforms were sublimated: the color and graphics are printed into the fabric itself, which supports detailed patterns, gradients, and color combinations without cracking or peeling. Tackle twill is the classic stitched-on look with real dimensional numbers. Neither is wrong, and a good supplier walks you through the choice instead of pushing one.',
      'HOW ORDERING WORKS: Every custom order includes a complimentary design proof before you commit, a real production sample photo review before the full run, and 3 to 4 week standard shipping sorted and labeled by player.',
    ],
  },
  {
    slug: 'when-the-gym-gets-loud',
    date: 'MAY 6, 2026',
    author: 'Alex Compton',
    title: 'WHEN THE GYM GETS LOUD: WHAT OUR KIDS SEE IN US',
    category: 'Youth Coaching & Parenting',
    excerpt:
      'A few weeks ago, I was sitting in the bleachers along the baseline at my son’s 8th-grade basketball game. It was a Sunday afternoon at Pewaukee High School with three games happening at once...',
    paragraphs: [
      'A few weeks ago, I was sitting in the bleachers along the baseline at my son’s 8th-grade basketball game. It was a Sunday afternoon at Pewaukee High School with three games happening at once. In our section, many parents were starting to get a little tense and passionate.',
      'In the middle of all the noise, one family stood out. They did not yell at the officials, the coaches, or the other kids. They encouraged their son and his teammates, and twice during the game they corrected their son—not on basketball, but on handling himself calmly in emotional moments.',
      'Coaches coach. Parents model. The way we carry ourselves sets the emotional tone. A phrase that has helped me throughout my life: cognition controls emotion. What I think about shapes how I feel.',
      'Practical Tip: Before every game, choose one word to model: calm, encouragement, gratitude, or poise. Return to it whenever emotions rise.',
    ],
  },
  {
    slug: 'protecting-the-joy-in-the-game',
    date: 'MARCH 4, 2026',
    author: 'Alex Compton',
    title: 'PROTECTING THE JOY IN THE GAME',
    category: 'Youth Coaching & Parenting',
    excerpt:
      'When my boys were young, I started filming their games so we could watch them together afterward. After so many years in professional basketball, breaking down film felt natural to me...',
    paragraphs: [
      'When my boys were young, I started filming their games so we could watch them together afterward. After years in basketball, breaking down film felt natural—I pictured us pausing clips and learning together.',
      'What I quickly learned was the difference between an adult’s lens and a child’s love for playing. Young athletes stick with sports long enough to grow only when the joy in the game stays bigger than the pressure around it.',
      'Ask your players what they enjoyed most before pointing out the two possessions you want to revisit on film.',
    ],
  },
  {
    slug: 'the-car-ride-home',
    date: 'FEBRUARY 17, 2026',
    author: 'Alex Compton',
    title: 'THE CAR RIDE HOME: CONNECT FIRST, CORRECT LATER BY ALEX COMPTON',
    category: 'Youth Coaching & Parenting',
    excerpt:
      'My boys have very different personalities, but during the basketball season that began in the winter of 2021, I began to notice a strong similarity during long drives home...',
    paragraphs: [
      'During the winter of 2021, my boys were on separate travel teams, meaning long drives home—sometimes close to an hour—with one boy in the car at a time.',
      'Those car rides taught me a simple rule: connect first, correct later. Right after a buzzer, emotions are raw. A parent or coach who leads with warmth keeps the channel open so actual coaching lands the next day at practice.',
    ],
  },
  {
    slug: 'choosing-the-right-aau-program',
    date: 'JANUARY 29, 2020',
    author: 'Allen Sportswear Editorial',
    title: 'CHOOSING THE RIGHT AAU PROGRAM',
    category: 'AAU & Travel Programs',
    excerpt:
      'Finding the right AAU or travel team can be daunting to any parent. Everyone wants to make sure they get into a competitive club that balances exposure, competition, and character formation.',
    paragraphs: [
      'Finding the right AAU or travel team can be daunting to any parent. Everyone wants a club that balances exposure, competition, skill development, and character formation.',
      'Look past tournament trophy photos: ask how practice time is structured, whether coaches prioritize fundamentals over win-at-all-costs rotations, and how clearly the program communicates costs, travel schedules, and uniform packages upfront.',
    ],
  },
  {
    slug: 'mastering-the-perfect-basketball-shot',
    date: 'JANUARY 7, 2026',
    author: 'Allen Sportswear Editorial',
    title: 'MASTERING THE ART: CRAFTING THE PERFECT BASKETBALL SHOT FROM 3-POINT RANGE, 2-POINT RANGE, AND LAYUPS',
    category: 'Basketball Training',
    excerpt:
      'Whether it’s a long-range bomb from beyond the arc or a graceful layup at the rim, each shot requires precision, technique, and deliberate repetition.',
    paragraphs: [
      'Great shooting is built on repeatable mechanics: balanced footwork before the catch, consistent release height, and soft touch around the rim.',
      'Structure shooting workouts around game-speed footwork—moving into catch-and-shoot threes, one-dribble pull-ups, and contested finishes with both hands.',
    ],
  },
  {
    slug: 'future-of-cheerleading-uniforms',
    date: 'NOVEMBER 5, 2025',
    author: 'Allen Sportswear Editorial',
    title: 'THE FUTURE OF CHEERLEADING UNIFORMS: SMART TECH, ECO-FABRICS, AND CUSTOM FIT',
    category: 'Cheerleading',
    excerpt:
      'Modern cheer uniforms pair four-way stretch Stride Lite performance knits with vivid full-sublimation designs built to hold their color across every competition floor.',
    paragraphs: [
      'Cheerleaders need skirts, shell tops, and bodysuits that stay anchored during stunts without sacrificing breathability under arena lights.',
      'Sublimated Stride Lite fabrics eliminate stiff cracking decals while letting squads incorporate custom gradients, metallic-look illusions, and intricate team trim.',
    ],
  },
  {
    slug: 'suiting-up-psychological-power',
    date: 'MAY 2024',
    author: 'Allen Sportswear Editorial',
    title: 'SUITING UP FOR SUCCESS: THE PSYCHOLOGICAL POWER OF GREAT BASKETBALL UNIFORMS',
    category: 'Team Culture',
    excerpt:
      'Why looking unified when your squad walks into the gym shifts confidence, sideline pride, and bench energy before tip-off.',
    paragraphs: [
      'When kids pull on matching game jerseys, shorts, and warmup shooters, they immediately carry themselves differently—and parents and opponents notice too.',
      'Every uniform Allen Sportswear makes is engineered to give rec clubs, middle schools, and AAU squads that same tunnel confidence.',
    ],
  },
  {
    slug: 'flag-football-mastery-drills',
    date: 'APRIL 2024',
    author: 'Allen Sportswear Editorial',
    title: 'FLAG FOOTBALL MASTERY: TOP DRILLS TO SKYROCKET YOUR TEAM TO CHAMPIONSHIP GLORY',
    category: 'Flag Football',
    excerpt:
      'Sharp route timing, hip-pull flag defense angles, and pocketless tournament kits for 5v5 and 7v7 squads.',
    paragraphs: [
      'Flag football moves fast on spacing and flag-pull angles. Dedicate 20 minutes each practice to mirror-box flag pulling and timing routes against zone coverage.',
    ],
  },
  {
    slug: 'spiking-success-volleyball-club',
    date: 'MAY 2024',
    author: 'Allen Sportswear Editorial',
    title: 'SPIKING SUCCESS: A COMPLETE GUIDE TO LAUNCHING A THRIVING VOLLEYBALL CLUB',
    category: 'Volleyball',
    excerpt:
      'Court rentals, coaching culture, transparent club dues, and coordinated jersey/libero uniform packages.',
    paragraphs: [
      'Launching a volleyball club starts with clear communication, reliable gym time, and crisp uniform packages—including contrasting libero tops that ship sorted by age group.',
    ],
  },
  {
    slug: 'best-baseball-offseason-drills',
    date: 'MARCH 2024',
    author: 'Allen Sportswear Editorial',
    title: 'BEST BASEBALL OFFSEASON DRILLS AND WHY THEY MATTER',
    category: 'Baseball',
    excerpt:
      'Arm-care progression, tee mechanics, and middle-infield footwork that pay dividends by opening weekend.',
    paragraphs: [
      'Consistent offseason band work and short-hop glove routines build resilient arms and confident defense long before first pitch.',
    ],
  },
  {
    slug: 'benefits-of-high-end-football-uniforms',
    date: 'FEBRUARY 2024',
    author: 'Allen Sportswear Editorial',
    title: 'THE BENEFITS OF HIGH END FOOTBALL UNIFORMS',
    category: 'Football',
    excerpt:
      'Reinforced double-ply shoulders, breathability, and fade-proof numbers built for a 10-game season.',
    paragraphs: [
      'Cheap mesh rips and peels by October. Sublimated and tackle-twill Stride Lite football uniforms withstand turf burns, pad friction, and weekly washes.',
    ],
  },
];

export function TheHuddlePage({ onStartDesign, onOpenQuote }: TheHuddlePageProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const activeArticle = HUDDLE_ARTICLES.find((a) => a.slug === selectedSlug) || null;

  return (
    <div>
      {/* Header */}
      <section className="bg-[#1B1611] text-white py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>The Huddle</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-white">
            COACHING, UNIFORMS, AND YOUTH SPORTS
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl">
            Resources for coaches, athletic directors, and program administrators.
          </p>
        </div>
      </section>

      {activeArticle ? (
        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-[780px] mx-auto px-4 sm:px-6 space-y-6">
            <button
              type="button"
              onClick={() => setSelectedSlug(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D71C24] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>← Back to The Huddle</span>
            </button>

            <div className="space-y-3 border-b border-[#E4E2DD] pb-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#78716C]">
                {activeArticle.category} · {activeArticle.date}
              </div>
              <h2 className="font-display text-2xl sm:text-4xl text-[#16130F] leading-[1.08]">
                {activeArticle.title}
              </h2>
              <p className="text-xs font-semibold text-[#57534E]">By {activeArticle.author}</p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#44403C] leading-relaxed">
              {activeArticle.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] p-6 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg text-[#16130F]">
                  OUTIFITTING YOUR PROGRAM THIS SEASON?
                </h3>
                <p className="text-xs text-[#57534E]">
                  Start your uniform design or request team pricing in minutes.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onStartDesign()}
                  className="px-4 py-2 bg-[#D71C24] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
                >
                  Start a design →
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote('Basketball')}
                  className="px-4 py-2 bg-white border border-[#D4D1CA] text-[#16130F] text-xs font-semibold rounded-[2px] cursor-pointer"
                >
                  Get a quote
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-[#F7F6F4] py-14 sm:py-20">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HUDDLE_ARTICLES.map((art) => (
              <article
                key={art.slug}
                className="bg-white border border-[#E4E2DD] hover:border-[#16130F] rounded-[4px] p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78716C]">
                    <span>{art.date}</span>
                    <span className="text-[#D71C24]">{art.category}</span>
                  </div>
                  <h2 className="font-display text-lg text-[#16130F] leading-snug">{art.title}</h2>
                  <p className="text-xs text-[#57534E] leading-relaxed">{art.excerpt}</p>
                </div>

                <div className="pt-3 border-t border-[#F0EEE9] flex items-center justify-between">
                  <span className="text-[11px] text-[#78716C]">{art.author}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSlug(art.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-[#D71C24] hover:underline cursor-pointer"
                  >
                    Read more →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
