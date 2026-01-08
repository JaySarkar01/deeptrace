import Image from "next/image";

export default function Index() {
  return (
    <section className="mb-10 flex flex-col items-center px-4 sm:px-6 lg:px-8 text-center">
      
      {/* AI Badge */}
      <div
        className="relative mt-12 inline-flex items-center gap-3 rounded-full px-5 py-1.5
                   bg-[#071b1f] border border-cyan-400/30
                   shadow-[0_0_25px_rgba(34,211,238,0.25)]"
      >
        <span
          className="h-2.5 w-2.5 rounded-full bg-cyan-300
                     shadow-[0_0_12px_rgba(165,243,252,0.9)] animate-pulse"
        />
        <span className="text-xs sm:text-sm font-semibold tracking-wide text-cyan-200">
          AI-POWERED DEEPFAKE DETECTION V2.0
        </span>
        <span className="absolute inset-0 rounded-full ring-1 ring-cyan-400/20 blur-[2px]" />
      </div>

      {/* Heading */}
      <div className="mt-10 max-w-6xl">
        <h1 className="text-white text-3xl sm:text-4xl lg:text-7xl font-semibold leading-tight">
          Detect deepfakes
        </h1>
        <h2 className="text-white/90 text-3xl sm:text-4xl lg:text-7xl font-semibold leading-tight">
          before they do damage.
        </h2>
      </div>

      {/* Description */}
      <p className="mt-6 max-w-2xl text-sm sm:text-base text-zinc-400 leading-relaxed">
        Advanced multi-modal AI that identifies synthetic video, audio, and imagery.
        Built for trust, enterprise security, and scale.
      </p>

      {/* CTA Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
        {/* Primary CTA */}
        <button
          className="flex items-center gap-3 rounded-full bg-white px-6 py-3
                     text-sm font-semibold text-black
                     hover:bg-zinc-200 transition shadow-md"
        >
          <Image
            src="/assets/logo/Vector.png"
            alt="Scan Icon"
            width={22}
            height={22}
          />
          Start Free Scan
        </button>

        {/* Secondary CTA */}
        <button
          className="flex items-center rounded-full border border-white/20
                     px-6 py-3 text-sm font-medium text-zinc-300
                     hover:text-white hover:border-white/40 transition"
        >
          See how it works
        </button>
      </div>

      {/* Compliance */}
      <div className="mt-16 flex flex-col items-center gap-5">
        <span className="text-xs tracking-widest font-medium text-zinc-500">
          SECURITY COMPLIANCE
        </span>
        <Image
          src="/assets/logo/Group15.png"
          alt="Security Compliance"
          width={150}
          height={80}
          className="object-contain opacity-80"
        />
      </div>
    </section>
  );
}
