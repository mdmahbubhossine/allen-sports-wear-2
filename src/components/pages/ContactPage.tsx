import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SPORTS, type QuoteRequest, type SportName } from '../../lib/domain';

interface ContactPageProps {
  onStartDesign: (sport?: SportName) => void;
}

export function ContactPage({ onStartDesign }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sport, setSport] = useState<SportName>('Basketball');
  const [message, setMessage] = useState('');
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
          teamName: 'Direct Contact Inquiry',
          email,
          phone: phone || '(407) 641-4900',
          sport,
          estimatedQty: 12,
          timeline: 'Contact Inquiry',
          notes: `[Contact Page] ${message}`,
        }),
      });
      const data = (await res.json()) as { quote?: QuoteRequest; error?: string };
      if (!res.ok || !data.quote) {
        setError(data.error || 'Could not send your message. Please check all required fields.');
      } else {
        setSubmitted(data.quote);
      }
    } catch {
      setError('Network error sending message. Please call (407) 641-4900 directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="bg-[#1B1611] text-white py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            Contact
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-white">GET IN TOUCH.</h1>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
            A real person reads every message and replies within one business day. Want answers
            faster? Call{' '}
            <a href="tel:8776925536" className="text-white underline hover:text-[#D71C24]">
              877 MY ALLEN (877-692-5536)
            </a>
            . We pick up, we know uniforms, and we would love to help you build something your team
            is proud to wear. Ready for a quote? Start your design instead—it is the faster path.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F6F4] py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E4E2DD] rounded-[4px] p-6 space-y-5">
              <h2 className="font-display text-xl text-[#16130F]">ALLEN SPORTSWEAR HQ</h2>
              <div className="space-y-4 text-sm text-[#44403C]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D71C24] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#16130F]">Headquarters</div>
                    <div>1809 E Broadway St, Unit 140</div>
                    <div>Oviedo, FL 32765</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D71C24] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#16130F]">Phone</div>
                    <div>
                      Toll-free:{' '}
                      <a href="tel:8776925536" className="hover:text-[#D71C24]">
                        877 MY ALLEN (877-692-5536)
                      </a>
                    </div>
                    <div>
                      Local:{' '}
                      <a href="tel:4076414900" className="hover:text-[#D71C24]">
                        (407) 641-4900
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D71C24] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#16130F]">Email</div>
                    <a
                      href="mailto:sales@allensportswear.com"
                      className="text-[#D71C24] hover:underline"
                    >
                      sales@allensportswear.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E4E2DD] rounded-[4px] p-6 space-y-3">
              <h3 className="text-sm font-bold text-[#16130F]">Want to see your colors first?</h3>
              <p className="text-xs text-[#57534E] leading-relaxed">
                Jump directly into the Allen Draftboard Uniform Builder—no login needed—to test your
                colors, patterns, mascots, and roster pricing right now.
              </p>
              <button
                type="button"
                onClick={() => onStartDesign()}
                className="px-5 py-2.5 bg-[#D71C24] hover:bg-[#B8151C] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Open Uniform Builder →
              </button>
            </div>
          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7 bg-white border border-[#E4E2DD] rounded-[4px] p-6 sm:p-8">
            <h2 className="font-display text-2xl text-[#16130F] mb-1">SEND US A MESSAGE</h2>
            <p className="text-xs text-[#78716C] mb-6">
              A representative responds within one business day.
            </p>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-[4px] space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  <span>Message Received — Reference {submitted.quoteNumber}</span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-800">
                  Thank you, <strong>{submitted.coachName}</strong>. Our Oviedo team has logged your
                  inquiry under {submitted.quoteNumber} and will follow up at{' '}
                  <strong>{submitted.email}</strong> within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setMessage('');
                  }}
                  className="px-4 py-2 bg-[#16130F] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="p-3 bg-red-50 border border-red-200 text-xs font-medium text-red-800 rounded-[2px]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#16130F] mb-1"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Coach Jordan Ellis"
                      className="w-full px-3 py-2 text-sm border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#16130F] mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="coach@program.org"
                      className="w-full px-3 py-2 text-sm border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#16130F] mb-1"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(407) 555-0190"
                      className="w-full px-3 py-2 text-sm border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-sport"
                      className="block text-xs font-semibold text-[#16130F] mb-1"
                    >
                      Sport
                    </label>
                    <select
                      id="contact-sport"
                      value={sport}
                      onChange={(e) => setSport(e.target.value as SportName)}
                      className="w-full px-3 py-2 text-sm border border-[#D4D1CA] rounded-[2px] bg-white focus:outline-none focus:border-[#16130F]"
                    >
                      {SPORTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#16130F] mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your team, roster count, timeline, or design questions..."
                    className="w-full px-3 py-2 text-sm border border-[#D4D1CA] rounded-[2px] focus:outline-none focus:border-[#16130F]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 bg-[#D71C24] hover:bg-[#B8151C] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold rounded-[2px] cursor-pointer"
                >
                  {submitting ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
