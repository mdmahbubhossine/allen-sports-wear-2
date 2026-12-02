import { CheckCircle2, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  calculateKitUnitPrice,
  calculateOrderTotals,
  formatCurrency,
  type CartUniformItem,
  type CustomOrder,
} from '../lib/domain';

interface CartDrawerProps {
  open: boolean;
  items: CartUniformItem[];
  onClose: () => void;
  onRemoveItem: (localId: string) => void;
  onClearCart: () => void;
  onOrderCreated: (order: CustomOrder) => void;
  onTrackOrder: (orderNumber: string) => void;
  onStartDesign: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
  onTrackOrder,
  onStartDesign,
}: CartDrawerProps) {
  const [coachName, setCoachName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organizationType, setOrganizationType] = useState('High School');
  const [taxExempt, setTaxExempt] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<CustomOrder | null>(null);

  if (!open) return null;

  const totals = calculateOrderTotals(
    items.map((item) => ({
      basePrice: item.basePrice,
      manufacturingType: item.manufacturingType,
      includeShorts: item.design.includeShorts,
      quantity: item.roster.length,
    })),
    taxExempt
  );

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          coachName,
          teamName,
          email,
          phone,
          organizationType,
          taxExempt,
          shippingAddress,
          items: items.map((i) => ({
            skuId: i.skuId,
            manufacturingType: i.manufacturingType,
            isSampleOrder: i.isSampleOrder,
            design: i.design,
            roster: i.roster,
          })),
        }),
      });
      const data = (await res.json()) as { order?: CustomOrder; error?: string };
      if (!res.ok || !data.order) {
        setError(data.error || 'Could not place uniform order.');
      } else {
        setConfirmedOrder(data.order);
        onClearCart();
        onOrderCreated(data.order);
      }
    } catch {
      setError('Network error while submitting order.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="bg-white w-full max-w-xl h-full flex flex-col shadow-2xl border-l border-zinc-200">
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between shrink-0">
          <div>
            <h2 id="cart-drawer-title" className="font-display text-lg text-zinc-950">
              TEAM UNIFORM BAG
            </h2>
            <p className="text-xs text-zinc-500">
              Blank stock is verified and reserved upon order submission.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Team Bag"
            className="p-2 rounded hover:bg-zinc-100 text-zinc-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmedOrder ? (
            <div className="space-y-6">
              <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-lg space-y-3">
                <div className="flex items-center gap-2.5 text-emerald-900">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  <h3 className="font-display text-xl">
                    ORDER {confirmedOrder.orderNumber} CONFIRMED
                  </h3>
                </div>
                <p className="text-sm text-emerald-800">
                  Status: <strong>{confirmedOrder.status}</strong> · Assigned Rep:{' '}
                  <strong>{confirmedOrder.repName}</strong>
                </p>
                <p className="text-xs text-emerald-700">
                  Blank inventory has been allocated for {confirmedOrder.teamName}. We’ll produce
                  your photo sample before running the full roster.
                </p>
              </div>

              <div className="border border-zinc-200 rounded-lg divide-y divide-zinc-200 text-sm">
                <div className="p-4 flex justify-between">
                  <span className="text-zinc-600">Team</span>
                  <span className="font-semibold text-zinc-950">{confirmedOrder.teamName}</span>
                </div>
                <div className="p-4 flex justify-between">
                  <span className="text-zinc-600">Coach Contact</span>
                  <span className="text-zinc-900">{confirmedOrder.email}</span>
                </div>
                <div className="p-4 flex justify-between">
                  <span className="text-zinc-600">Total Paid / Billed</span>
                  <span className="font-mono tabular-nums font-bold text-zinc-950">
                    {formatCurrency(confirmedOrder.grandTotal)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const num = confirmedOrder.orderNumber;
                    handleClose();
                    onTrackOrder(num);
                  }}
                  className="flex-1 py-3 px-4 bg-[#DC1E28] hover:bg-[#B5161F] text-white text-sm font-semibold rounded cursor-pointer"
                >
                  Track Order &amp; Sample Proof →
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="py-3 px-4 border border-zinc-300 text-zinc-800 text-sm font-semibold rounded cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-base font-semibold text-zinc-900">Your Team Bag is empty.</p>
              <p className="text-sm text-zinc-500 max-w-xs mx-auto">
                Configure your team colors, lettering, and player roster in the Uniform Customizer
                to add a kit.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onStartDesign();
                }}
                className="px-5 py-2.5 bg-[#DC1E28] hover:bg-[#B5161F] text-white text-sm font-semibold rounded cursor-pointer"
              >
                Open Uniform Customizer →
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item) => {
                  const qty = item.roster.length;
                  const pricing = calculateKitUnitPrice(
                    item.basePrice,
                    item.manufacturingType,
                    item.design.includeShorts,
                    qty
                  );
                  const lineTotal = pricing.discountedUnitPrice * qty;

                  return (
                    <div
                      key={item.localId}
                      className="p-4 border border-zinc-200 rounded-lg bg-zinc-50 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-zinc-300 shrink-0"
                              style={{ backgroundColor: item.design.primaryColor }}
                              aria-hidden="true"
                            />
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-zinc-300 shrink-0"
                              style={{ backgroundColor: item.design.secondaryColor }}
                              aria-hidden="true"
                            />
                            <h3 className="text-sm font-bold text-zinc-950">{item.productName}</h3>
                          </div>
                          <p className="text-xs text-zinc-600">
                            {item.sport} · {item.manufacturingType}
                            {item.design.includeShorts ? ' + Shorts' : ''} ·{' '}
                            {item.isSampleOrder ? 'Production Sample' : `${qty} Uniforms`}
                          </p>
                          <p className="text-xs font-mono text-zinc-500">
                            SKU {item.skuCode} · Team text “{item.design.teamText}”
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.localId)}
                          aria-label={`Remove ${item.productName} from bag`}
                          className="p-1.5 text-zinc-400 hover:text-red-600 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="pt-2 border-t border-zinc-200 flex items-center justify-between text-xs">
                        <span className="text-zinc-600 tabular-nums">
                          {qty} × {formatCurrency(pricing.discountedUnitPrice)}
                          {pricing.discountRate > 0 && (
                            <span className="ml-1.5 text-emerald-700 font-semibold">
                              ({Math.round(pricing.discountRate * 100)}% vol. off)
                            </span>
                          )}
                        </span>
                        <span className="font-mono tabular-nums font-bold text-sm text-zinc-950">
                          {formatCurrency(lineTotal)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-lg space-y-2 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>List Subtotal</span>
                  <span className="font-mono tabular-nums">{formatCurrency(totals.subtotal)}</span>
                </div>
                {totals.discountTotal > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Volume Tier Savings</span>
                    <span className="font-mono tabular-nums">
                      -{formatCurrency(totals.discountTotal)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>Estimated Tax {taxExempt ? '(Tax-Exempt)' : '(7% FL)'}</span>
                  <span className="font-mono tabular-nums">{formatCurrency(totals.taxTotal)}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Team Box Shipping {totals.shippingTotal === 0 ? '(Free $500+)' : ''}</span>
                  <span className="font-mono tabular-nums">
                    {formatCurrency(totals.shippingTotal)}
                  </span>
                </div>
                <div className="pt-2 border-t border-zinc-200 flex justify-between font-bold text-zinc-950 text-base">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">{formatCurrency(totals.grandTotal)}</span>
                </div>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handleCheckout} className="space-y-4 pt-2 border-t border-zinc-200">
                <h3 className="text-sm font-bold text-zinc-950 uppercase tracking-wide">
                  Coach &amp; Team Delivery Details
                </h3>

                {error && (
                  <div
                    role="alert"
                    className="p-3 bg-red-50 border border-red-200 rounded text-xs font-medium text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="co-coach" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Coach / Buyer Name
                    </label>
                    <input
                      id="co-coach"
                      type="text"
                      required
                      value={coachName}
                      onChange={(e) => setCoachName(e.target.value)}
                      placeholder="Coach Jordan Ellis"
                      className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-team" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Team / Program Name
                    </label>
                    <input
                      id="co-team"
                      type="text"
                      required
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="Orlando Hawks 16U"
                      className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="co-email" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Email (used for sample sign-off)
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="coach@hawks.org"
                      className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-phone" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(407) 555-0155"
                      className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                  <div>
                    <label htmlFor="co-org" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Organization Type
                    </label>
                    <select
                      id="co-org"
                      value={organizationType}
                      onChange={(e) => setOrganizationType(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-zinc-300 rounded bg-white focus:outline-none focus:border-zinc-900"
                    >
                      <option value="High School">High School</option>
                      <option value="Middle School">Middle School</option>
                      <option value="AAU / Travel Club">AAU / Travel Club</option>
                      <option value="Rec League">Rec League</option>
                      <option value="College">College</option>
                      <option value="Military / First Responder">Military / First Responder</option>
                    </select>
                  </div>

                  <label className="flex items-center gap-2.5 pt-5 text-xs font-medium text-zinc-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={taxExempt}
                      onChange={(e) => setTaxExempt(e.target.checked)}
                      className="w-4 h-4 accent-[#DC1E28]"
                    />
                    <span>School / AAU Tax-Exempt</span>
                  </label>
                </div>

                <div>
                  <label htmlFor="co-addr" className="block text-xs font-semibold text-zinc-700 mb-1">
                    Shipping Address
                  </label>
                  <input
                    id="co-addr"
                    type="text"
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="1400 Court Ave, Oviedo, FL 32765"
                    className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-5 bg-[#DC1E28] hover:bg-[#B5161F] disabled:opacity-60 text-white text-sm font-semibold rounded transition-colors cursor-pointer"
                >
                  {submitting
                    ? 'Reserving Stock & Placing Order...'
                    : `Place Uniform Order (${formatCurrency(totals.grandTotal)})`}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
