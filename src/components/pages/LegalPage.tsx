interface LegalPageProps {
  type: 'privacy' | 'terms';
}

const PRIVACY_SECTIONS = [
  {
    heading: '1. WHO WE ARE',
    body: [
      'Allen Sportswear Inc. is a Florida corporation headquartered at: 1809 E Broadway St, Unit 140, Oviedo, FL 32765 · Phone: (407) 641-4900 · Email: sales@allensportswear.com.',
      'We design and manufacture custom athletic uniforms for school programs, recreational leagues, AAU teams, and similar organizations.',
    ],
  },
  {
    heading: '2. INFORMATION WE COLLECT',
    body: [
      'Information you give us: When you request a quote, contact us, or use our uniform builder, you may provide your name, email address, phone number, team or organization name, sport and quantity, and any design notes or files.',
      'We do not use advertising pixels (Meta Pixel, Google Ads remarketing tags, or similar) on the Site.',
    ],
  },
  {
    heading: '3. ANALYTICS & SESSION FUNCTIONALITY',
    body: [
      'We evaluate aggregate navigation and interaction metrics to understand how coaches move through the uniform builder so we can fix anything confusing.',
    ],
  },
  {
    heading: '4. COOKIES & LOCAL SESSION STATE',
    body: [
      'We use strictly necessary browser session state to support form submission, team bag cart continuity, and uniform customization.',
    ],
  },
  {
    heading: '5. SMS (TEXT MESSAGE) COMMUNICATIONS',
    body: [
      'When you provide your phone number in our quote form, you may receive transactional text messages about your quote or active order (1 to 3 messages per inquiry or active order). Message and data rates may apply. Reply STOP to opt out, or HELP / call (407) 641-4900.',
    ],
  },
  {
    heading: '6. HOW WE SHARE YOUR INFORMATION',
    body: [
      'We do not sell or rent customer contact information. Information is shared only with shipping carriers and production fulfillment partners necessary to deliver your uniforms.',
    ],
  },
  {
    heading: '7. DATA RETENTION',
    body: [
      'Saved uniform designs, quote records, and past order rosters are retained so returning programs can reorder add-on jerseys seamlessly in future seasons.',
    ],
  },
  {
    heading: '8. YOUR RIGHTS AND CHOICES',
    body: [
      'You may request access to, correction of, or deletion of your team contact records at any time by contacting sales@allensportswear.com.',
    ],
  },
  {
    heading: '9. CHILDREN’S PRIVACY',
    body: [
      'Our ordering and quote workflows are intended solely for adult coaches, parents, athletic directors, and program administrators.',
    ],
  },
  {
    heading: '10. SECURITY',
    body: [
      'We maintain administrative and technical safeguards to protect contact and order details transmitted through this website.',
    ],
  },
  {
    heading: '11. CHANGES TO THIS POLICY',
    body: [
      'Updates to this policy are posted with a revised Effective Date above.',
    ],
  },
  {
    heading: '12. GOVERNING LAW',
    body: [
      'This Privacy Policy is governed by the laws of the State of Florida.',
    ],
  },
  {
    heading: '13. CONTACT US',
    body: [
      'Questions regarding privacy can be sent to sales@allensportswear.com or mailed to 1809 E Broadway St, Unit 140, Oviedo, FL 32765.',
    ],
  },
];

const TERMS_SECTIONS = [
  {
    heading: '1. SCOPE OF THESE TERMS',
    body: [
      'These Terms govern your use of the Allen Sportswear Inc. website (including the Uniform Draftboard Builder and Order Tracker), your submission of quote requests, and any purchase of custom athletic uniforms from Allen Sportswear Inc.',
    ],
  },
  {
    heading: '2. USE OF THE SITE',
    body: [
      'You may use the Site for lawful purposes related to evaluating or purchasing Allen Sportswear products for your team or organization. We reserve the right to refuse service to anyone for any reason.',
    ],
  },
  {
    heading: '3. QUOTES, ORDERS, AND THE ORDERING PROCESS',
    body: [
      '3a. What makes an order official: A quote is the start of a conversation, not a binding order. An order becomes official once you have approved your order form and placed an approved form of payment, verified purchase order, or cleared check.',
      '3b. Minimum order quantity: Our minimum order quantity is 8 pieces per order.',
      '3c. Custom nature of orders: All Allen Sportswear products are custom-manufactured to your specifications. We do not carry stock inventory of finished uniforms.',
      '3d. Production sample approval: For most orders, we produce a physical production sample before the full run and email you photos for review and approval before full production begins.',
      '3e. Typical turnaround: Our typical production turnaround is 3 to 4 weeks from order confirmation. Rush production may be available depending on capacity.',
    ],
  },
  {
    heading: '4. PRICING AND PAYMENT',
    body: [
      'Most orders are paid in full when placed. For schools, established programs, and approved accounts, a 50% production deposit / 50% prior to shipment arrangement may be confirmed by your representative. All prices are in US dollars.',
    ],
  },
  {
    heading: '5. CANCELLATIONS AND CHANGES',
    body: [
      'Once custom cutting and sublimation begin after production sample approval, orders cannot be cancelled or altered without production adjustment costs.',
    ],
  },
  {
    heading: '6. SHIPPING AND DELIVERY',
    body: [
      'All team orders ship nationwide and to APO/FPO military addresses sorted by player. Delivery timing is subject to carrier conditions outside our control.',
    ],
  },
  {
    heading: '7. PRODUCT QUALITY AND DEFECTS',
    body: [
      'Because uniforms are custom-made to your specifications, we do not accept general returns or offer refunds. Any manufacturing defect flagged within 3 days of delivery will be replaced at no charge.',
    ],
  },
  {
    heading: '8. CUSTOMER-PROVIDED ARTWORK AND LOGOS',
    body: [
      'You represent that you hold authorization or license for any team logos, mascots, or artwork submitted for customization.',
    ],
  },
  {
    heading: '9. INTELLECTUAL PROPERTY',
    body: [
      'All Allen Sportswear website design templates, brand marks, and Draftboard pattern art remain the intellectual property of Allen Sportswear Inc.',
    ],
  },
  {
    heading: '10. USER ACCOUNTS AND SAVED DESIGNS',
    body: [
      'Saved uniform configurations and roster details are stored to enable seamless quoting, sample proof sign-off, and add-on reorders.',
    ],
  },
  {
    heading: '11. DISCLAIMER OF WARRANTIES & 12. LIMITATION OF LIABILITY',
    body: [
      'Except as explicitly guaranteed for manufacturing defects reported within 3 days of receipt, products are provided as approved at the production sample stage, and liability is limited to the purchase price of the affected order.',
    ],
  },
  {
    heading: '13. INDEMNIFICATION & 14. GOVERNING LAW',
    body: [
      'These Terms are governed by the laws of the State of Florida, with venue in Seminole County, Florida.',
    ],
  },
  {
    heading: '15. CHANGES TO THESE TERMS & 16. CONTACT US',
    body: [
      'Allen Sportswear Inc., 1809 E Broadway St, Unit 140, Oviedo, FL 32765 · (407) 641-4900 · sales@allensportswear.com.',
    ],
  },
];

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <div>
      <section className="bg-[#1B1611] text-white py-14 sm:py-20">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D71C24]">
            Legal
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-white">
            {isPrivacy ? 'PRIVACY POLICY' : 'TERMS AND CONDITIONS'}
          </h1>
          <p className="text-xs sm:text-sm text-white/75">
            Effective Date: June 13, 2026 · Last Updated: June 13, 2026 · Allen Sportswear Inc.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-8">
          {sections.map((sec) => (
            <div key={sec.heading} className="space-y-2 pb-6 border-b border-[#EAE7E1] last:border-b-0">
              <h2 className="font-display text-lg text-[#16130F]">{sec.heading}</h2>
              {sec.body.map((para, i) => (
                <p key={i} className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
