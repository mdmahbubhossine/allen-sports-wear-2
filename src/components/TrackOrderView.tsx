import { CheckCircle2, PackageCheck, Search } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { formatCurrency, type CustomOrder, type OrderStatus } from '../lib/domain';
import { JerseyPreviewSvg } from './JerseyPreviewSvg';

interface TrackOrderViewProps {
  initialOrderQuery?: string;
}

const PIPELINE_STEPS: OrderStatus[] = [
  'Proof Pending',
  'Sample Production',
  'Sample Approved',
  'In Production',
  'Shipped',
];

export function TrackOrderView({ initialOrderQuery = 'AS-2026-1001' }: TrackOrderViewProps) {
  const [query, setQuery] = useState(initialOrderQuery);
  const [orders, setOrders] = useState<CustomOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [approvalEmail, setApprovalEmail] = useState<Record<string, string>>({});
  const [approvalMsg, setApprovalMsg] = useState<Record<string, string>>({});

  const runLookup = async (searchValue: string) => {
    const clean = searchValue.trim();
    if (!clean) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/orders/track?q=${encodeURIComponent(clean)}`);
      const data = (await res.json()) as { orders?: CustomOrder[]; error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not look up order.');
        setOrders([]);
      } else {
        setOrders(data.orders || []);
      }
      setSearched(true);
    } catch {
      setError('Network error looking up order.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrderQuery) {
      setQuery(initialOrderQuery);
      void runLookup(initialOrderQuery);
    }
  }, [initialOrderQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runLookup(query);
  };

  const handleApproveSample = async (orderNumber: string) => {
    const email = (approvalEmail[orderNumber] || '').trim();
    if (!email) {
      setApprovalMsg((prev) => ({
        ...prev,
        [orderNumber]: 'Enter the coach email address on file to confirm approval.',
      }));
      return;
    }

    try {
      const res = await fetch(
        `/api/orders/${encodeURIComponent(orderNumber)}/approve-sample`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        }
      );
      const data = (await res.json()) as { order?: CustomOrder; error?: string };
      if (!res.ok || !data.order) {
        setApprovalMsg((prev) => ({
          ...prev,
          [orderNumber]: data.error || 'Approval failed.',
        }));
      } else {
        setOrders((prev) =>
          prev.map((o) => (o.orderNumber === orderNumber ? data.order! : o))
        );
        setApprovalMsg((prev) => ({
          ...prev,
          [orderNumber]: 'Production sample approved! Moving to full team run.',
        }));
      }
    } catch {
      setApprovalMsg((prev) => ({
        ...prev,
        [orderNumber]: 'Network error approving sample.',
      }));
    }
  };

  return (
    <div className="bg-[#F8F8F7] min-h-screen py-12">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DC1E28]">
            Order Status &amp; Sample Sign-Off
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-zinc-950">
            TRACK YOUR TEAM ORDER.
          </h1>
          <p className="text-sm text-zinc-600 max-w-2xl">
            Enter your Allen Sportswear order number or coach email address to view live
            production progress, inspect your confirmed roster, or sign off on your production
            sample.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-zinc-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-3"
        >
          <div className="flex-1 relative">
            <label htmlFor="track-query" className="sr-only">
              Order Number or Coach Email
            </label>
            <Search
              className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="track-query"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. AS-2026-1001 or coach@school.edu"
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-900"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-[#DC1E28] hover:bg-[#B5161F] text-white text-sm font-semibold rounded-lg cursor-pointer whitespace-nowrap"
          >
            {loading ? 'Searching...' : 'Look Up Order'}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <span>Try sample orders:</span>
          {['AS-2026-1001', 'AS-2026-1002', 'AS-2026-1003', 'AS-2026-1004'].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => {
                setQuery(num);
                void runLookup(num);
              }}
              className="font-mono px-2 py-1 bg-white border border-zinc-200 rounded hover:border-zinc-400 text-zinc-800 cursor-pointer"
            >
              {num}
            </button>
          ))}
        </div>

        {error && (
          <div role="alert" className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
            {error}
          </div>
        )}

        {searched && !loading && orders.length === 0 && !error && (
          <div className="bg-white border border-zinc-200 rounded-xl p-10 text-center space-y-2">
            <p className="text-base font-semibold text-zinc-900">No matching orders found.</p>
            <p className="text-sm text-zinc-500">
              Double-check your order number (like AS-2026-1001) or the email address used at
              checkout.
            </p>
          </div>
        )}

        <div className="space-y-6">
          {orders.map((order) => {
            const stepIndex = PIPELINE_STEPS.indexOf(order.status);
            const canApproveSample =
              order.status === 'Proof Pending' || order.status === 'Sample Production';

            return (
              <article
                key={order.id}
                className="bg-white border border-zinc-200 rounded-xl overflow-hidden"
              >
                <div className="p-6 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-mono text-lg font-bold text-zinc-950">
                        {order.orderNumber}
                      </h2>
                      <span className="text-xs font-semibold text-[#DC1E28]">
                        · {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-600">
                      {order.teamName} · {order.coachName} · Rep: {order.repName}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="font-mono tabular-nums text-lg font-bold text-zinc-950">
                      {formatCurrency(order.grandTotal)}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {order.taxExempt ? 'Tax-Exempt School / Club' : 'Standard Tax Applied'}
                    </div>
                  </div>
                </div>

                {/* Production Timeline */}
                {order.status !== 'Cancelled' ? (
                  <div className="p-6 bg-zinc-50 border-b border-zinc-200">
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {PIPELINE_STEPS.map((step, idx) => {
                        const completed = stepIndex >= idx;
                        const current = stepIndex === idx;
                        return (
                          <div
                            key={step}
                            className={`p-3 rounded-lg border text-xs ${
                              current
                                ? 'bg-white border-[#DC1E28] text-zinc-950 font-semibold'
                                : completed
                                ? 'bg-white border-zinc-300 text-zinc-800'
                                : 'bg-zinc-100 border-zinc-200 text-zinc-400'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-mono">0{idx + 1}</span>
                              {completed && (
                                <CheckCircle2
                                  className={`w-3.5 h-3.5 ${
                                    current ? 'text-[#DC1E28]' : 'text-emerald-600'
                                  }`}
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <div>{step}</div>
                          </div>
                        );
                      })}
                    </div>

                    {order.samplePhotoNote && (
                      <div className="mt-4 p-3.5 bg-white border border-zinc-200 rounded-lg flex items-start gap-2.5 text-xs text-zinc-700">
                        <PackageCheck className="w-4 h-4 text-[#DC1E28] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-zinc-950">Rep Production Note: </strong>
                          {order.samplePhotoNote}
                        </div>
                      </div>
                    )}

                    {canApproveSample && (
                      <div className="mt-4 p-4 bg-white border border-zinc-300 rounded-lg space-y-3">
                        <div className="text-xs font-semibold text-zinc-900">
                          Ready to approve your production sample for the full run?
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="email"
                            aria-label={`Confirm coach email for ${order.orderNumber}`}
                            value={approvalEmail[order.orderNumber] || ''}
                            onChange={(e) =>
                              setApprovalEmail((prev) => ({
                                ...prev,
                                [order.orderNumber]: e.target.value,
                              }))
                            }
                            placeholder={`Enter coach email (${order.email})`}
                            className="flex-1 px-3 py-2 text-xs border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                          />
                          <button
                            type="button"
                            onClick={() => void handleApproveSample(order.orderNumber)}
                            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded cursor-pointer whitespace-nowrap"
                          >
                            Approve Production Sample
                          </button>
                        </div>
                      </div>
                    )}

                    {(approvalMsg[order.orderNumber] || order.sampleApprovedAt) && (
                      <div
                        role="status"
                        className="mt-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2 text-xs font-semibold text-emerald-900"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>
                          {approvalMsg[order.orderNumber] ||
                            `Production sample approved on ${new Date(order.sampleApprovedAt!).toLocaleDateString()}.`}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 bg-red-50 border-b border-red-200 text-xs font-semibold text-red-800">
                    This order was cancelled and its blank inventory was returned to stock.
                  </div>
                )}

                {/* Order Line Items & Roster */}
                <div className="p-6 space-y-6">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                    >
                      <div className="md:col-span-4 bg-zinc-50 border border-zinc-200 rounded-lg p-4">
                        <JerseyPreviewSvg
                          sport={item.sport}
                          design={item.design}
                          playerNumber={item.roster[0]?.jerseyNumber || '23'}
                          playerName={item.roster[0]?.playerName || 'PLAYER'}
                          side="front"
                        />
                        <div className="pt-2 text-center text-xs text-zinc-600">
                          {item.productName} · {item.manufacturingType}
                        </div>
                      </div>

                      <div className="md:col-span-8 space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-bold text-zinc-950">
                            Confirmed Roster ({item.quantity} uniforms)
                          </span>
                          <span className="font-mono tabular-nums text-zinc-700">
                            {formatCurrency(item.unitPrice)} / kit
                          </span>
                        </div>

                        <div className="overflow-x-auto border border-zinc-200 rounded-lg">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                                <th className="py-2 px-3 font-semibold">Jersey #</th>
                                <th className="py-2 px-3 font-semibold">Player Name</th>
                                <th className="py-2 px-3 font-semibold">Size</th>
                                <th className="py-2 px-3 font-semibold">Cut</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                              {item.roster.map((p) => (
                                <tr key={p.id}>
                                  <td className="py-1.5 px-3 font-mono tabular-nums font-semibold">
                                    #{p.jerseyNumber}
                                  </td>
                                  <td className="py-1.5 px-3">{p.playerName}</td>
                                  <td className="py-1.5 px-3 font-mono">{p.size}</td>
                                  <td className="py-1.5 px-3 text-zinc-600">{p.cut}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
