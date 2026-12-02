import { CheckCircle2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SPORTS, type QuoteRequest, type SportName } from '../lib/domain';

interface QuoteModalProps {
  open: boolean;
  initialSport?: SportName;
  onClose: () => void;
}

export function QuoteModal({ open, initialSport = 'Basketball', onClose }: QuoteModalProps) {
  const [coachName, setCoachName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sport, setSport] = useState<SportName>(initialSport);
  const [estimatedQty, setEstimatedQty] = useState('15');
  const [timeline, setTimeline] = useState('3-4 weeks');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<QuoteRequest | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          coachName,
          teamName,
          email,
          phone,
          sport,
          estimatedQty: Number(estimatedQty),
          timeline,
          notes,
        }),
      });
      const data = (await res.json()) as { quote?: QuoteRequest; error?: string };
      if (!res.ok || !data.quote) {
        setError(data.error || 'Could not submit quote request.');
      } else {
        setSubmittedQuote(data.quote);
      }
    } catch {
      setError('Network error submitting quote request.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmittedQuote(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="bg-white rounded-xl border border-zinc-200 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
          <div>
            <h2 id="quote-modal-title" className="font-display text-xl text-zinc-950">
              REQUEST A TEAM QUOTE
            </h2>
            <p className="text-xs text-zinc-500">
              Volume pricing, tax-exempt invoices, and complimentary mockups.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close quote modal"
            className="p-2 rounded hover:bg-zinc-100 text-zinc-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedQuote ? (
          <div className="p-6 space-y-5">
            <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-emerald-950">
                  Quote Request {submittedQuote.quoteNumber} Received
                </p>
                <p className="text-emerald-800">
                  A dedicated rep will send your custom artwork proof and team pricing for{' '}
                  <strong>{submittedQuote.teamName}</strong> within 1 business day.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="w-full py-2.5 px-4 bg-zinc-950 text-white text-sm font-semibold rounded cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="p-3 bg-red-50 border border-red-200 rounded text-xs font-medium text-red-800"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="qt-coach" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Coach / Contact Name
                </label>
                <input
                  id="qt-coach"
                  type="text"
                  required
                  value={coachName}
                  onChange={(e) => setCoachName(e.target.value)}
                  placeholder="Coach Alex Rivera"
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                />
              </div>
              <div>
                <label htmlFor="qt-team" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Team / School Name
                </label>
                <input
                  id="qt-team"
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Oviedo Titans 14U"
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="qt-email" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Email Address
                </label>
                <input
                  id="qt-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="coach@team.org"
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                />
              </div>
              <div>
                <label htmlFor="qt-phone" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Phone Number
                </label>
                <input
                  id="qt-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(407) 555-0190"
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="qt-sport" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Sport
                </label>
                <select
                  id="qt-sport"
                  value={sport}
                  onChange={(e) => setSport(e.target.value as SportName)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded bg-white focus:outline-none focus:border-zinc-900"
                >
                  {SPORTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="qt-qty" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Estimated Qty
                </label>
                <input
                  id="qt-qty"
                  type="number"
                  min={1}
                  required
                  value={estimatedQty}
                  onChange={(e) => setEstimatedQty(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                />
              </div>
              <div>
                <label htmlFor="qt-time" className="block text-xs font-semibold text-zinc-700 mb-1">
                  Timeline
                </label>
                <select
                  id="qt-time"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 rounded bg-white focus:outline-none focus:border-zinc-900"
                >
                  <option value="3-4 weeks">Standard (3–4 wks)</option>
                  <option value="2-3 weeks (Rush)">Rush (2–3 wks)</option>
                  <option value="Next season">Next season</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="qt-notes" className="block text-xs font-semibold text-zinc-700 mb-1">
                Colors, Logos, or Special Requests
              </label>
              <textarea
                id="qt-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us your colors, reversible vs single-ply preference, or tax-exempt status..."
                className="w-full px-3 py-2 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 bg-[#DC1E28] hover:bg-[#B5161F] disabled:opacity-60 text-white text-sm font-semibold rounded cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit Quote Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
