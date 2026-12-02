import { Check, Tag, X } from 'lucide-react';
import { UNIFORM_SIZES, type SportName } from '../lib/domain';

interface SizeChartModalProps {
  open: boolean;
  onClose: () => void;
  onStartDesign: (sport?: SportName) => void;
}

const SIZE_SPECS: Record<
  (typeof UNIFORM_SIZES)[number],
  { label: string; chest: string; waist: string; length: string }
> = {
  YS: { label: 'Youth Small (6–8)', chest: '25–27"', waist: '22–24"', length: '21.5"' },
  YM: { label: 'Youth Medium (10–12)', chest: '28–30"', waist: '25–27"', length: '23.5"' },
  YL: { label: 'Youth Large (14–16)', chest: '31–33"', waist: '28–30"', length: '25.5"' },
  AS: { label: 'Adult Small', chest: '35–37"', waist: '28–30"', length: '28.5"' },
  AM: { label: 'Adult Medium', chest: '38–40"', waist: '31–33"', length: '29.5"' },
  AL: { label: 'Adult Large', chest: '41–43"', waist: '34–36"', length: '30.5"' },
  AXL: { label: 'Adult XL', chest: '44–46"', waist: '37–40"', length: '31.5"' },
  A2XL: { label: 'Adult 2XL', chest: '47–50"', waist: '41–44"', length: '32.5"' },
};

export function SizeChartModal({ open, onClose, onStartDesign }: SizeChartModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-chart-title"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="w-full max-w-2xl bg-white rounded-[4px] border border-[#E4E2DD] shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E4E2DD] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
              Sizing Specifications
            </p>
            <h2 id="size-chart-title" className="font-display text-lg text-[#16130F]">
              ALLEN SPORTSWEAR SIZE CHART
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size chart modal"
            className="p-1.5 text-[#57534E] hover:text-[#16130F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs text-[#57534E]">
            Athletic-cut measurements in inches. Youth, Men’s, and Women’s cuts are available for
            every roster player inside the Uniform Builder.
          </p>

          <div className="overflow-x-auto border border-[#E4E2DD] rounded-[4px]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F7F6F4] border-b border-[#E4E2DD] text-[#57534E]">
                  <th className="py-2.5 px-3 font-bold">Code</th>
                  <th className="py-2.5 px-3 font-bold">Fit</th>
                  <th className="py-2.5 px-3 font-bold">Chest</th>
                  <th className="py-2.5 px-3 font-bold">Waist (Shorts)</th>
                  <th className="py-2.5 px-3 font-bold">Jersey Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7E1]">
                {UNIFORM_SIZES.map((sz) => {
                  const row = SIZE_SPECS[sz];
                  return (
                    <tr key={sz} className="hover:bg-[#F7F6F4]/60">
                      <td className="py-2 px-3 font-mono font-bold text-[#16130F]">{sz}</td>
                      <td className="py-2 px-3 text-[#16130F]">{row.label}</td>
                      <td className="py-2 px-3 font-mono tabular-nums text-[#57534E]">
                        {row.chest}
                      </td>
                      <td className="py-2 px-3 font-mono tabular-nums text-[#57534E]">
                        {row.waist}
                      </td>
                      <td className="py-2 px-3 font-mono tabular-nums text-[#57534E]">
                        {row.length}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold border border-[#E4E2DD] rounded-[2px] text-[#57534E] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartDesign();
              }}
              className="px-5 py-2 text-xs font-semibold bg-[#D71C24] hover:bg-[#B8151C] text-white rounded-[2px] cursor-pointer"
            >
              Open Uniform Builder →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PromosModalProps {
  open: boolean;
  onClose: () => void;
  onStartDesign: () => void;
  onOpenQuote: () => void;
}

export function PromosModal({ open, onClose, onStartDesign, onOpenQuote }: PromosModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="promos-modal-title"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="w-full max-w-xl bg-white rounded-[4px] border border-[#E4E2DD] shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#1B1611] text-white flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
              Current Team Programs
            </p>
            <h2 id="promos-modal-title" className="font-display text-lg text-white">
              PROMOS &amp; VOLUME PRICING
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close promos dialog"
            className="p-1.5 text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 border border-[#E4E2DD] rounded-[4px] bg-[#F7F6F4] space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#D71C24]">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>15+ Kits Tier</span>
              </div>
              <p className="font-display text-xl text-[#16130F]">8% OFF TEAM ORDER</p>
              <p className="text-xs text-[#57534E]">
                Automatically applied in the Uniform Builder &amp; Team Bag for rosters of 15–29
                uniforms.
              </p>
            </div>

            <div className="p-4 border border-[#E4E2DD] rounded-[4px] bg-[#F7F6F4] space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#D71C24]">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>30+ Program Tier</span>
              </div>
              <p className="font-display text-xl text-[#16130F]">15% OFF PROGRAM ORDER</p>
              <p className="text-xs text-[#57534E]">
                Ideal for school leagues, AAU clubs, and multi-team travel programs ordering 30+
                uniforms.
              </p>
            </div>
          </div>

          <ul className="space-y-2 text-xs text-[#57534E] pt-1">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#D71C24] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#16130F]">Military &amp; First Responders:</strong>{' '}
                SDVOSB veteran-owned partner pricing for active units, base intramural leagues, and
                first responder squads.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#D71C24] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#16130F]">Complimentary Production Sample Proof:</strong>{' '}
                Real stitched sample photos sent for coach approval before full-run cutting.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#D71C24] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#16130F]">Free Team Shipping Over $500:</strong> Sorted by
                player name and number to your door.
              </span>
            </li>
          </ul>

          <div className="pt-3 flex flex-wrap justify-end gap-2.5 border-t border-[#E4E2DD]">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQuote();
              }}
              className="px-4 py-2 text-xs font-semibold border border-[#D4D1CA] hover:border-[#16130F] rounded-[2px] text-[#16130F] cursor-pointer"
            >
              Ask Rep About Program Pricing
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartDesign();
              }}
              className="px-5 py-2 text-xs font-semibold bg-[#D71C24] hover:bg-[#B8151C] text-white rounded-[2px] cursor-pointer"
            >
              Start a Design →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
