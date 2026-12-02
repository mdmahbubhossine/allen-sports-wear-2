import { CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { QuoteRequest } from '../../lib/domain';
import { CheckBadgeIcon } from '../BrandSvgs';

export function DistributorPage() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('');
  const [network, setNetwork] = useState('');
  const [background, setBackground] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<QuoteRequest | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          coachName: name,
          teamName: company || `${name} Distribution`,
          email,
          phone,
          sport: 'Basketball',
          estimatedQty: 30,
          timeline: 'Distributor Application',
          notes: `[Distributor Program] Region: ${region} | Network: ${network} | Background: ${background}`,
        }),
      });
      const data = (await res.json()) as { quote?: QuoteRequest; error?: string };
      if (!res.ok || !data.quote) {
        setError(data.error || 'Could not submit inquiry. Please complete required fields.');
      } else {
        setSubmitted(data.quote);
      }
    } catch {
      setError('Network error submitting inquiry. Email sales@allensportswear.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1B1611] text-white py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            Partner Program
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-white">BECOME A DISTRIBUTOR</h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
            Earn by connecting coaches and leagues with the uniforms they need. Approved
            distributors get full product support and competitive margins.
          </p>
        </div>
      </section>

      {/* Program Details */}
      <section className="bg-white py-14 sm:py-20 border-b border-[#E4E2DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                What the program is
              </p>
              <h2 className="font-display text-2xl text-[#16130F]">
                YOU SELL THE UNIFORMS. WE DESIGN, MANUFACTURE, AND SHIP THEM.
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Allen Sportswear builds custom team uniforms in our own shop. Distributors are the
                people who connect coaches, programs, and leagues with that work, and earn on every
                order they bring in.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg text-[#16130F]">WHO IT IS FOR</h3>
              <p className="text-xs sm:text-sm text-[#57534E]">
                The best distributors already have a foot in the world we serve. If any of these
                sound like you, we should talk:
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#44403C]">
                {[
                  'Coaches, former players, and officials with real relationships across local sports',
                  'People with a network in rec, scholastic, club, AAU, or semi-pro programs',
                  'Entrepreneurs with sales drive who want a territory of their own',
                  'Existing sales teams that can work a region',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#D71C24] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <CheckBadgeIcon size={10} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg text-[#16130F]">WHAT YOU GET</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#44403C]">
                {[
                  'Leads from your territory, forwarded to you',
                  'Product and sales training so you can speak to every line',
                  'Design support from our in-house team on every quote',
                  'Sample gear and sales materials to show in person',
                  'Distributor pricing and competitive margins on what you sell',
                  'One manufacturer behind you, from first design to final delivery',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#16130F] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <CheckBadgeIcon size={10} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-6 bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
                How it works
              </p>
              <h2 className="font-display text-2xl text-[#16130F]">START THE CONVERSATION</h2>
              <p className="text-xs sm:text-sm text-[#57534E]">
                Tell us about you and your territory. A real person replies within one business day
                to cover open territories, program tiers, pricing, and terms.
              </p>
            </div>

            {submitted ? (
              <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-[4px] space-y-2.5">
                <div className="flex items-center gap-2 font-bold text-sm text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  <span>Distributor Inquiry Logged ({submitted.quoteNumber})</span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-800">
                  Thank you, <strong>{submitted.coachName}</strong>. Our partner team will review{' '}
                  <strong>{region || 'your territory'}</strong> and connect with you at{' '}
                  {submitted.email} within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {error && (
                  <div
                    role="alert"
                    className="p-3 bg-red-50 border border-red-200 text-xs text-red-800 rounded-[2px]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="dist-name"
                      className="block text-xs font-semibold text-[#16130F] mb-1"
                    >
                      Your name
                    </label>
                    <input
                      id="dist-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="dist-company"
                      className="block text-xs font-semibold text-[#16130F] mb-1"
                    >
                      Company or organization
                    </label>
                    <input
                      id="dist-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="dist-email"
                      className="block text-xs font-semibold text-[#16130F] mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="dist-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="dist-phone"
                      className="block text-xs font-semibold text-[#16130F] mb-1"
                    >
                      Phone
                    </label>
                    <input
                      id="dist-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dist-region"
                    className="block text-xs font-semibold text-[#16130F] mb-1"
                  >
                    Region or territory you’d cover
                  </label>
                  <input
                    id="dist-region"
                    type="text"
                    required
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    placeholder="e.g., Central Florida / Orlando Metro"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dist-network"
                    className="block text-xs font-semibold text-[#16130F] mb-1"
                  >
                    Your network: the sports, leagues, schools, or teams you’re connected to
                  </label>
                  <textarea
                    id="dist-network"
                    rows={3}
                    required
                    value={network}
                    onChange={(e) => setNetwork(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dist-bg"
                    className="block text-xs font-semibold text-[#16130F] mb-1"
                  >
                    Sales or business background
                  </label>
                  <textarea
                    id="dist-bg"
                    rows={2}
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-[#D71C24] hover:bg-[#B8151C] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
                >
                  {submitting ? 'Submitting Application...' : 'Submit Distributor Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
