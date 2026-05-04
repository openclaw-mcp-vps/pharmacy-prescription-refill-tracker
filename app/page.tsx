export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For patients with chronic conditions & caregivers
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Track Prescription Refills<br />Across Every Pharmacy
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Consolidate all your prescriptions in one place. Get automated refill reminders, track medication adherence, and never run out of critical meds again.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-lg"
        >
          Start Tracking — $7/mo
        </a>
        <div className="mt-6 flex justify-center gap-8 text-sm text-[#8b949e]">
          <span>✓ Multi-pharmacy support</span>
          <span>✓ Refill reminders</span>
          <span>✓ Adherence tracking</span>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto bg-[#161b22]">
          <div className="text-center mb-6">
            <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
            <div className="text-5xl font-bold text-white mb-1">$7</div>
            <div className="text-[#8b949e] text-sm">per month</div>
          </div>
          <ul className="space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited prescriptions</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> All pharmacy integrations</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> SMS & email reminders</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Caregiver access (up to 3)</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Adherence reports</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Cancel anytime</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which pharmacies are supported?</h3>
            <p className="text-[#8b949e] text-sm">We support all major chains including CVS, Walgreens, Rite Aid, Walmart Pharmacy, and thousands of independent pharmacies. You can also manually add any pharmacy.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How do refill reminders work?</h3>
            <p className="text-[#8b949e] text-sm">We calculate your refill date based on your prescription days supply and send you SMS and email reminders 7 days, 3 days, and 1 day before you run out — so you always have time to refill.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Is my health data secure?</h3>
            <p className="text-[#8b949e] text-sm">Yes. All data is encrypted at rest and in transit. We follow HIPAA-compliant practices and never sell your personal health information to third parties.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} RxTracker. All rights reserved.</p>
      </footer>
    </main>
  )
}
