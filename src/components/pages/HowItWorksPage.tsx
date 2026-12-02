import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import type { SportName } from '../../lib/domain';
import type { AppView } from '../../lib/routes';

interface HowItWorksPageProps {
  onStartDesign: (sport?: SportName) => void;
  onOpenQuote: (sport?: SportName) => void;
  onNavigate: (view: AppView) => void;
}

const PHASES = [
  {
    tag: 'PHASE 1 · DESIGN · DAY 1',
    title: 'TELL US WHO YOUR TEAM IS.',
    body: 'You start by describing your program: your sport, your colors, your mascot, the feeling you want. Our team builds your first design concepts and a quote, fast. Not templates. Not “pick a colorway.” Actual concepts for your specific program. Share them with your assistant coach, your parents group, your athletic director, your players. Nothing is locked until you say so.',
    leftTitle: 'WHAT YOU NEED',
    leftBody: 'Your sport. Your colors. A logo if you have one. Your season start date.',
    rightTitle: 'WHAT WE DO',
    rightBody: 'Build your first concepts. Flag anything that looks off. Wait for you to be ready.',
  },
  {
    tag: 'PHASE 2 · YOURS · DAYS 2-5',
    title: 'A REAL PERSON TAKES OVER.',
    body: 'Once you are ready to move forward, your rep is assigned. They know everything from your first design session: your colors, your timeline, your approximate roster size. They send you a full design proof. Every detail: player names, numbers, logo placement, colors confirmed. Nothing goes to production until you sign off in writing.',
    leftTitle: 'WHAT YOU NEED',
    leftBody: 'Your roster: names, numbers, sizes. A spreadsheet works fine.',
    rightTitle: 'WHAT WE DO',
    rightBody: 'Build your proof. Proofread everything. Wait for your approval.',
  },
  {
    tag: 'PHASE 3 · PRODUCTION · 3 TO 4 WEEKS',
    title: 'YOU GO BACK TO COACHING.',
    body: 'Your order is in production. Your rep monitors it. If anything comes up—a material question, a production issue—they handle it and tell you what happened. You do not chase updates. You get them.',
    leftTitle: 'WHAT YOU DO',
    leftBody: 'Coach your team.',
    rightTitle: 'WHAT WE DO',
    rightBody: 'Own the order.',
  },
  {
    tag: 'PHASE 4 · GAME DAY AND BEYOND',
    title: 'THEY ARRIVE RIGHT. AND WE’RE ALREADY THINKING ABOUT NEXT SEASON.',
    body: 'Your uniforms arrive. Your rep confirms everything landed correctly. If something is not right, we make it right. Your design stays on file. Your program is known to us. Next season is faster.',
    leftTitle: 'DELIVERY',
    leftBody: 'Sorted and bagged by player name and number.',
    rightTitle: 'NEXT SEASON',
    rightBody: 'Your artwork and roster stay archived for quick reorders.',
  },
];

const COMMON_QUESTIONS = [
  {
    q: 'What if I don’t have a logo?',
    a: 'No problem at all. Pick from our built-in mascot library in the Uniform Builder or let our in-house graphic designer create a clean wordmark or crest for your team.',
  },
  {
    q: 'What if a player is added after I’ve ordered?',
    a: 'Talk directly to your rep. Before full-run cutting starts we can update your roster sheet, and after delivery we keep your artwork on file for single fill-in reorders.',
  },
  {
    q: 'Do you work with schools and purchase orders?',
    a: 'Yes. We accept school district Purchase Orders (POs), checks, bank wire, and tax-exempt certificates across all 50 states.',
  },
  {
    q: 'What if something arrives wrong?',
    a: 'Flag any manufacturing defect within 3 days of delivery and we replace it at zero cost to your program.',
  },
  {
    q: 'What sports do you do?',
    a: 'Basketball, Football, Flag Football, Baseball, Softball, Soccer, Volleyball, Cheerleading, plus Esports and Wrestling.',
  },
];

export function HowItWorksPage({
  onStartDesign,
  onOpenQuote,
  onNavigate,
}: HowItWorksPageProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1B1611] text-white py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
              The process
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-white leading-[1.02]">
              HERE’S WHAT HAPPENS WHEN YOU WORK WITH US.
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              No mystery. No waiting to find out what the process is. Here is every step: what you
              do, what we do, and what you never have to think about.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuote('Basketball')}
                className="px-6 py-3 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
              >
                Tell us your sport and season date →
              </button>
              <button
                type="button"
                onClick={() => onStartDesign()}
                className="px-6 py-3 border border-white/35 hover:border-white text-white text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
              >
                Start a design in Builder
              </button>
            </div>
            <p className="text-xs text-white/65">
              Takes 60 seconds. One person handles it from here. · 20+ YEARS · SDVOSB CERTIFIED ·
              VETERAN-OWNED · FAMILY-OWNED
            </p>
          </div>
        </div>
      </section>

      {/* 4 Phases */}
      <section className="bg-white py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-8">
          {PHASES.map((phase) => (
            <div
              key={phase.tag}
              className="border border-[#E4E2DD] rounded-[4px] overflow-hidden bg-white"
            >
              <div className="p-6 sm:p-8 space-y-3 border-b border-[#E4E2DD]">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D71C24]">
                  {phase.tag}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#16130F]">{phase.title}</h2>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">{phase.body}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#E4E2DD] bg-[#F7F6F4]">
                <div className="p-5 sm:px-8 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#78716C]">
                    {phase.leftTitle}
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#16130F]">
                    {phase.leftBody}
                  </p>
                </div>
                <div className="p-5 sm:px-8 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#D71C24]">
                    {phase.rightTitle}
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#16130F]">
                    {phase.rightBody}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Standard / Rush / Reorders */}
      <section className="bg-[#F7F6F4] py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E4E2DD] rounded-[4px] p-6 space-y-2">
            <h3 className="font-display text-lg text-[#16130F]">STANDARD</h3>
            <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
              3 to 4 weeks* from the day you approve your design. *Large or high-volume orders may
              run 4 to 6 weeks.
            </p>
          </div>
          <div className="bg-white border border-[#E4E2DD] rounded-[4px] p-6 space-y-2">
            <h3 className="font-display text-lg text-[#D71C24]">RUSH</h3>
            <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
              Ask us. Rush options are sometimes available depending on season and production. We
              will tell you honestly what is possible.
            </p>
          </div>
          <div className="bg-white border border-[#E4E2DD] rounded-[4px] p-6 space-y-2">
            <h3 className="font-display text-lg text-[#16130F]">REORDERS</h3>
            <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
              Faster. Your design and roster stay on file so adding players mid-season or next year
              takes one message.
            </p>
          </div>
        </div>
      </section>

      {/* Common Questions + CTA */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl text-[#16130F]">COMMON QUESTIONS</h2>
            <button
              type="button"
              onClick={() => onNavigate('faqs')}
              className="text-xs font-semibold text-[#D71C24] hover:underline cursor-pointer"
            >
              View all 30 FAQs →
            </button>
          </div>

          <div className="divide-y divide-[#E4E2DD] border-y border-[#E4E2DD]">
            {COMMON_QUESTIONS.map((item, idx) => {
              const open = openIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIdx(open ? null : idx)}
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

          <div className="p-8 bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] text-center space-y-4">
            <h3 className="font-display text-2xl text-[#16130F]">READY TO START?</h3>
            <p className="text-xs sm:text-sm text-[#57534E]">
              Tell us about your team. We will take it from there. A real person replies within one
              business day.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuote('Basketball')}
                className="px-6 py-2.5 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Tell us your sport and season date →
              </button>
              <button
                type="button"
                onClick={() => onStartDesign()}
                className="px-6 py-2.5 bg-white border border-[#D4D1CA] hover:border-[#16130F] text-[#16130F] text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Open Uniform Builder
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
