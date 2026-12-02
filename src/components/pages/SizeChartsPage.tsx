import { Ruler } from 'lucide-react';
import { useState } from 'react';
import type { SportName } from '../../lib/domain';
import type { AppView } from '../../lib/routes';
import { SIZE_CHART_CATEGORIES } from '../../lib/sizeChartData';

interface SizeChartsPageProps {
  onStartDesign: (sport?: SportName) => void;
  onNavigate: (view: AppView) => void;
}

export function SizeChartsPage({ onStartDesign, onNavigate }: SizeChartsPageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SIZE_CHART_CATEGORIES[activeIdx] || SIZE_CHART_CATEGORIES[0];

  return (
    <div>
      {/* Header */}
      <section className="bg-[#1B1611] text-white py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sizing Guide</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-white">SIZE CHARTS</h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl">
            Every number below is a finished garment measurement in inches. Compare against a
            uniform your players already wear, or measure the player and allow room for movement.
          </p>
        </div>
      </section>

      {/* Interactive 16-Tab Strip */}
      <section className="bg-[#F7F6F4] border-b border-[#E4E2DD] py-5">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div role="tablist" aria-label="Sport size chart categories" className="flex flex-wrap gap-2">
            {SIZE_CHART_CATEGORIES.map((cat, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={cat.tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-[2px] cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#16130F] text-white'
                      : 'bg-white text-[#57534E] border border-[#E4E2DD] hover:border-[#16130F] hover:text-[#16130F]'
                  }`}
                >
                  {cat.tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Category Tables */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-10">
          {/* Sizing Tip Callout */}
          <div className="bg-[#F7F6F4] border-l-4 border-[#D71C24] border border-[#E4E2DD] rounded-[2px] p-5 space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D71C24]">
              Sizing Tip
            </div>
            <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
              The numbers in these tables are finished garment measurements, not body measurements.
              Add 4 to 6 inches of chest allowance depending on how fitted or loose your team likes
              to wear their jerseys. Youth (YXS–YXL) and Adult (S–4XL) can be mixed freely on the
              same order.
            </p>
          </div>

          <div className="space-y-8">
            {current.tables.map((table) => {
              const colCount = table.rows.reduce((max, r) => Math.max(max, r.length), 0);
              return (
                <div
                  key={table.heading}
                  className="border border-[#E4E2DD] rounded-[4px] overflow-hidden"
                >
                  <div className="bg-[#1B1611] text-white px-5 py-3.5">
                    <h2 className="font-display text-sm sm:text-base tracking-wide">
                      {table.heading}
                    </h2>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <tbody>
                        {table.rows.map((row, rowIdx) => {
                          const isGroupBanner = row[0] === '' && row.length <= 4;
                          const isColumnHeader = row[0].trim().toLowerCase() === 'measurement';
                          if (isGroupBanner) {
                            const labels = row.slice(1);
                            const nextSizes = (table.rows[rowIdx + 1] || []).slice(1);
                            const youthCount = nextSizes.filter((s) => /^y/i.test(s.trim())).length;
                            const totalSizeCols = Math.max(
                              nextSizes.length,
                              colCount - 1,
                              labels.length,
                            );
                            const adultCount = Math.max(1, totalSizeCols - youthCount);
                            const spans = labels.map((label, i) => {
                              const lower = label.trim().toLowerCase();
                              if (lower === 'youth' && youthCount > 0) return youthCount;
                              if (lower === 'adult' && labels.length === 2) return adultCount;
                              const fallbackBase = Math.floor(
                                totalSizeCols / Math.max(1, labels.length),
                              );
                              const fallbackRem = totalSizeCols % Math.max(1, labels.length);
                              return fallbackBase + (i === labels.length - 1 ? fallbackRem : 0);
                            });
                            return (
                              <tr
                                key={rowIdx}
                                className="bg-[#F7F6F4] border-b border-[#E4E2DD] text-[10px] font-bold uppercase tracking-[0.12em] text-[#78716C]"
                              >
                                <th className="py-2 px-3 border-r border-[#E4E2DD]" />
                                {labels.map((label, i) => (
                                  <th
                                    key={`${label}-${i}`}
                                    colSpan={spans[i]}
                                    className="py-2 px-3 text-center border-r last:border-r-0 border-[#E4E2DD]"
                                  >
                                    {label}
                                  </th>
                                ))}
                              </tr>
                            );
                          }

                          return (
                            <tr
                              key={rowIdx}
                              className={
                                isColumnHeader
                                  ? 'bg-[#EAE7E1] border-b border-[#D4D1CA] font-bold text-[#16130F]'
                                  : 'border-b last:border-b-0 border-[#EAE7E1] hover:bg-[#F7F6F4]/70'
                              }
                            >
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={cellIdx}
                                  className={`py-2.5 px-3 whitespace-nowrap ${
                                    cellIdx === 0
                                      ? 'font-bold text-[#16130F] bg-[#F7F6F4]/70 border-r border-[#E4E2DD]'
                                      : isColumnHeader
                                        ? 'font-mono font-bold text-center text-[#16130F]'
                                        : 'font-mono tabular-nums text-center text-[#44403C]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-lg text-[#16130F]">NOT SURE ABOUT YOUR SIZE?</h3>
              <p className="text-xs sm:text-sm text-[#57534E]">
                Custom inseams, sleeve lengths, and extended sizes up to 7XL are available. Contact
                our team and we will confirm measurements before cutting.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 bg-white border border-[#D4D1CA] hover:border-[#16130F] text-[#16130F] text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Ask Sizing Question
              </button>
              <button
                type="button"
                onClick={() => onStartDesign()}
                className="px-5 py-2.5 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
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
