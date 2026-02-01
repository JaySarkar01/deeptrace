export default function Pricing() {
  return (
    <section className="relative bg-black text-white px-6 sm:px-10 lg:px-20 py-16 lg:py-24">
      
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black opacity-95" />

      <div className="relative z-10">
        {/* Heading */}
        <div className="text-center mb-12 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold">
            Simple <span className="text-white/60">pricing</span>
          </h2>
          <p className="text-white/50 mt-3 text-sm sm:text-base lg:text-lg">
            Scale as you grow.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
          
          {/* Starter */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 sm:p-8 lg:p-10 backdrop-blur-md">
            <h3 className="text-lg lg:text-xl font-semibold mb-4">
              Starter
            </h3>

            <div className="text-4xl lg:text-5xl font-bold mb-6 lg:mb-8">
              $0
              <span className="text-lg lg:text-xl font-medium text-white/60">
                /month
              </span>
            </div>

            <ul className="space-y-3 lg:space-y-4 text-sm lg:text-base text-white/70 mb-8 lg:mb-12">
              <li>✓ 10 scans per month</li>
              <li>✓ Basic AI authenticity check</li>
              <li>✓ Image & short video support</li>
            </ul>

            <button className="w-full rounded-full border border-white/20 py-3 text-sm font-medium hover:bg-white hover:text-black transition">
              Get Started
            </button>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border border-white/20 bg-gradient-to-b from-white/10 to-white/[0.03] p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-[0_0_60px_rgba(255,255,255,0.05)]">
            <h3 className="text-lg lg:text-xl font-semibold mb-4">
              Pro <span className="text-white/60">(Most Popular)</span>
            </h3>

            <div className="text-4xl lg:text-5xl font-bold mb-6 lg:mb-8">
              $49
              <span className="text-lg lg:text-xl font-medium text-white/60">
                /month
              </span>
            </div>

            <ul className="space-y-3 lg:space-y-4 text-sm lg:text-base text-white/70 mb-8 lg:mb-12">
              <li>✓ 500 scans per month</li>
              <li>✓ Advanced deepfake detection (image & video)</li>
              <li>✓ Detailed forensic confidence score</li>
              <li>✓ Frame-by-frame video analysis</li>
              <li>✓ API access for integrations</li>
            </ul>

            <button className="w-full rounded-full bg-white text-black py-3 text-sm font-semibold hover:opacity-90 transition">
              Purchase Now
            </button>
          </div>

          {/* Enterprise */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] p-6 sm:p-8 lg:p-10 backdrop-blur-md">
            <h3 className="text-lg lg:text-xl font-semibold mb-4">
              Enterprise
            </h3>

            <div className="text-4xl lg:text-5xl font-bold mb-6 lg:mb-8">
              $199
              <span className="text-lg lg:text-xl font-medium text-white/60">
                /month
              </span>
            </div>

            <ul className="space-y-3 lg:space-y-4 text-sm lg:text-base text-white/70 mb-8 lg:mb-12">
              <li>✓ Unlimited scans at scale</li>
              <li>✓ Enterprise-grade deepfake & manipulation detection</li>
              <li>✓ Full forensic reports with metadata analysis</li>
              <li>✓ Frame-by-frame video analysis</li>
            </ul>

            <button className="w-full rounded-full border border-white/20 py-3 text-sm font-medium hover:bg-white hover:text-black transition">
              Purchase Now
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
