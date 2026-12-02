import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import type { SportName } from '../../lib/domain';

interface FaqsPageProps {
  onOpenQuote: (sport?: SportName) => void;
  onStartDesign: (sport?: SportName) => void;
}

interface FaqGroup {
  id: string;
  category: string;
  items: Array<{ q: string; a: string }>;
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'ordering',
    category: 'ORDERING',
    items: [
      {
        q: 'How do I start a custom uniform order?',
        a: 'The easiest way is to open the Allen Draftboard, pick a design for your sport, drop in your team colors and name, and save it. Your rep gets the saved design and contacts you to confirm specs, pricing, and timeline. You can also call us at (407) 641-4900 or email sales@allensportswear.com, and we will walk you through the whole process.',
      },
      {
        q: 'What is the minimum order quantity?',
        a: 'The minimum order is 8 uniform sets.',
      },
      {
        q: 'What information do I need to complete an order?',
        a: 'Have your team name, player names (if applicable), player numbers (optional), sizes for every player, and any special requests such as longer inseams ready. The more complete your roster, the faster your order moves.',
      },
      {
        q: 'Can I order beyond my exact roster count?',
        a: 'Yes, and many repeat customers do. Ordering a few extra sets covers new players joining the team mid-season or re-ordering in future years without re-tooling the design.',
      },
      {
        q: 'Can I get help if I am not sure what design I want?',
        a: 'Absolutely. Call us at (407) 641-4900 or email us. Within one business day we will have several design options for you to look at.',
      },
      {
        q: 'Can I replicate an existing uniform design?',
        a: 'Yes. If you have a uniform you like and want your team’s details on it, our in-house designer can recreate it. Note: we will not copy trademarked logos or copyrighted material without proper authorization.',
      },
      {
        q: 'How do I check my order status?',
        a: 'Email sales@allensportswear.com or call (407) 641-4900. Once your order ships, we will send you the tracking number. You can also use Track Order right here on the website.',
      },
    ],
  },
  {
    id: 'samples-and-files',
    category: 'SAMPLES AND FILES',
    items: [
      {
        q: 'Can I request a product sample before I order?',
        a: 'Call us at (407) 641-4900 to ask about sample availability. Sample availability varies by product and time of year.',
      },
      {
        q: 'Do you produce a sample of my actual order before the full run?',
        a: 'For medium to large orders we produce a production sample first and email you photos for approval. If you need a physical garment shipped to you, let us know and we will factor that into your timeline.',
      },
      {
        q: 'What logo file formats do you accept?',
        a: 'We accept JPG, BMP, PDF, PSD, GIF, and TIFF. Vector files (AI, EPS, SVG) give the cleanest result at any print size. If you only have a raster file, send it and our in-house designer will work with it.',
      },
    ],
  },
  {
    id: 'quality-and-production',
    category: 'QUALITY AND PRODUCTION',
    items: [
      {
        q: 'What does “professional quality” mean?',
        a: 'It means fabrics and construction at the level of collegiate and semi-pro uniforms: high-quality materials, detailed designs, and lettering that is meticulously applied for both appearance and durability.',
      },
      {
        q: 'How are names, numbers, and graphics applied?',
        a: 'Every Allen uniform is fully sublimated as standard, which means your design, names, and numbers are printed directly into the fabric so they will not crack, peel, or fade. Our Pro upgrade adds tackle twill: letters and numbers cut from twill and sewn onto the garment, the look most associated with professional and collegiate uniforms. You can have sublimated, sewn tackle twill, or both on the same uniform.',
      },
      {
        q: 'What fabrics are available?',
        a: 'Our standard fabric is Stride Lite, Allen’s own poly-spandex performance knit. We make it the default because it is a genuine upgrade over classic athletic fabrics: four-way stretch that moves with the player, plus moisture-wicking and breathability that the plain 100% polyester used on generic stock uniforms cannot match. Because we are a custom manufacturer, the full range is still available, including Dri-Fit, Pro Mesh, and other classic fabrics. We lead with Stride Lite because it is simply a better fabric, but if you need a specific material, tell your rep and we will build with it.',
      },
      {
        q: 'Can I request fabric swatches?',
        a: 'Yes. Email sales@allensportswear.com or call us and we can discuss what is available.',
      },
      {
        q: 'What fonts are available for names and numbers?',
        a: 'Our Draftboard has a full library of popular sports fonts built in. Need something outside that library? Our in-house designer can match anything: any font, any design, even hand-drawn art. Just send it to your rep.',
      },
    ],
  },
  {
    id: 'turnaround-and-rush',
    category: 'TURNAROUND AND RUSH ORDERS',
    items: [
      {
        q: 'How long does production take?',
        a: 'Most orders ship in 3 to 4 weeks from the time your design is approved and payment clears. This is a typical range. Actual timeline depends on order size and current production volume.',
      },
      {
        q: 'Do you accept rush orders?',
        a: 'Rush orders needed in less than 4 weeks may be possible depending on current production capacity. Call us and we will tell you what we can do.',
      },
      {
        q: 'How fast is delivery once my order ships?',
        a: 'We use major freight carriers and can confirm delivery dates at the time of your order. Delivery timing is subject to carrier conditions outside our control.',
      },
    ],
  },
  {
    id: 'sizing',
    category: 'SIZING',
    items: [
      {
        q: 'What sizes do you carry?',
        a: 'Most products run Youth XS through Adult 4XL. Larger sizes up to 7XL are available upon request. See our size charts for detailed measurements by sport.',
      },
      {
        q: 'How should I choose a size?',
        a: 'Our size charts list actual garment measurements. Compare them against the player’s body measurements and add the allowance you want. A player with a 42″ chest might choose an adult Large (48″ chest) for a 6″ allowance, or an adult XL (50″ chest) for more room. It depends on how loose or fitted your team prefers their jerseys.',
      },
      {
        q: 'Can I order bigger than standard sizes, like 4XL or 5XL?',
        a: 'Yes. We can go up to 7XL on our regular size chart. Contact us for availability and any applicable surcharge.',
      },
      {
        q: 'Can I request custom inseams or sleeve lengths?',
        a: 'Yes. Include the custom measurement on your order form and we will cut to your spec.',
      },
    ],
  },
  {
    id: 'payment-and-discounts',
    category: 'PAYMENT AND DISCOUNTS',
    items: [
      {
        q: 'How do I pay?',
        a: 'We accept credit card, check, money order, school purchase order, and bank wire. Your rep will walk you through the options when you approve your order.',
      },
      {
        q: 'What are the payment terms?',
        a: 'Payment is due when you approve your Sales Order. For larger orders, a partial payment arrangement to start production may be available. Ask your rep.',
      },
      {
        q: 'Do you offer discounts?',
        a: 'We offer a 10% military discount, verified with valid service ID at quote time. For large team or program orders, ask your rep about team pricing. We also appreciate referrals: if you introduce us to your league or other teams, we are happy to talk about how we can thank you.',
      },
    ],
  },
  {
    id: 'returns-and-defects',
    category: 'RETURNS AND DEFECTS',
    items: [
      {
        q: 'What is your return policy?',
        a: 'Because uniforms are custom-made to your specifications, we do not accept returns or offer refunds. If you receive a defective item, flag it within 3 days of delivery and we will replace it at no charge. Photos of the defect may be required.',
      },
    ],
  },
  {
    id: 'distributor-program',
    category: 'DISTRIBUTOR PROGRAM',
    items: [
      {
        q: 'How do I become an Allen distributor?',
        a: 'Email sales@allensportswear.com or call us and let us know you are interested. We evaluate all applications and provide approved affiliates with full product and management support.',
      },
      {
        q: 'Do I need to be involved in sports to become a distributor?',
        a: 'Not necessarily. While many of our most successful distributors are active in leagues as coaches, referees, or volunteers, others come from retail or promotional products backgrounds. We look at each application on its own merits.',
      },
    ],
  },
  {
    id: 'why-allen',
    category: 'WHY ALLEN',
    items: [
      {
        q: 'What makes Allen uniforms better?',
        a: 'We own our own factory, so we control production from beginning to end. No shortcuts. Our designs are created by our in-house designer and refined over more than 20 years in the field. Our personal service means you have one rep who knows your team and stays with your order from design to delivery.',
      },
      {
        q: 'Why should I choose Allen Sportswear?',
        a: 'Most coaches are won over when they see the finished uniform. What keeps them coming back year after year is the personal service: a rep who knows them, pricing that is honest, and a designer who will keep working until the uniform looks exactly right. We have been at this since 2004. We are a family business, and we treat every order like it matters.',
      },
    ],
  },
];

export function FaqsPage({ onOpenQuote, onStartDesign }: FaqsPageProps) {
  const [openKey, setOpenKey] = useState<string | null>('ordering-0');

  return (
    <div>
      <section className="bg-[#1B1611] text-white py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            Help Center
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-white">
            FREQUENTLY ASKED QUESTIONS
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl">
            Everything you need to know about ordering, sizing, production, and getting your team
            dressed right.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F6F4] border-b border-[#E4E2DD] py-4">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 flex flex-wrap gap-2">
          {FAQ_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                document.getElementById(`faq-${g.id}`)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-3 py-1.5 bg-white border border-[#E4E2DD] hover:border-[#16130F] text-[10px] font-bold uppercase tracking-[0.08em] text-[#16130F] rounded-[2px] cursor-pointer"
            >
              {g.category}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-12">
          {FAQ_GROUPS.map((group) => (
            <div key={group.id} id={`faq-${group.id}`} className="scroll-mt-20 space-y-3">
              <h2 className="font-display text-lg sm:text-xl text-[#D71C24] border-b-2 border-[#16130F] pb-2">
                {group.category}
              </h2>

              <div className="divide-y divide-[#E4E2DD] border-b border-[#E4E2DD]">
                {group.items.map((item, idx) => {
                  const key = `${group.id}-${idx}`;
                  const isOpen = openKey === key;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="text-xs sm:text-sm font-bold text-[#16130F] group-hover:text-[#D71C24] transition-colors">
                          {item.q}
                        </span>
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#D71C24] shrink-0" />
                        ) : (
                          <Plus className="w-4 h-4 text-[#78716C] shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <p className="pb-4 pr-8 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] p-8 text-center space-y-4">
            <h2 className="font-display text-2xl text-[#16130F]">STILL HAVE A QUESTION?</h2>
            <p className="text-xs sm:text-sm text-[#57534E]">
              Our team is ready to help. Fastest during business hours at (407) 641-4900.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuote('Basketball')}
                className="px-6 py-2.5 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Get a quote
              </button>
              <button
                type="button"
                onClick={() => onStartDesign()}
                className="px-6 py-2.5 bg-white border border-[#D4D1CA] hover:border-[#16130F] text-[#16130F] text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Open Uniform Builder →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
