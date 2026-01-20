import Image from "next/image";

export default function Architecture() {
  return (
    <section className="bg-black text-white py-20 flex flex-col items-center">
      
      {/* HEADER */}
      <div className="px-6 md:px-20 mb-14 max-w-5xl text-center">
        <h1 className="text-4xl font-bold mb-4">
          Architecture <span className="text-zinc-400">of Truth</span>
        </h1>
        <p className="text-zinc-400 text-sm">
          Our proprietary engine combines frame-by-frame analysis with audio spectrography.
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center items-center w-full max-w-5xl">
        
        {/* CARD 1 */}
        <div className="border border-zinc-700 rounded-xl p-5 w-fit inline-flex flex-col gap-3">
          <h1 className="text-xl font-medium">Multi-Modal Detection</h1>
          <p className="text-sm text-zinc-400 max-w-xs">
            We analyze audio waveforms and sync-discrepancies.
          </p>
          <Image
            src="/assets/Image/waves.png"
            alt="wave"
            width={400}
            height={200}
            className="w-auto h-auto"
          />
        </div>

        {/* CARD 2 */}
        <div className="border border-zinc-700 rounded-xl p-5 w-fit inline-flex flex-col gap-3">
          <h1 className="text-xl font-medium">Real-Time API</h1>
          <p className="text-sm text-zinc-400 max-w-xs">
            Integrate directly into your pipeline.
          </p>
          <span className="text-xs text-green-400 font-mono">
            POST /v1/scan
          </span>
          <Image
            src="/assets/Image/hands.png"
            alt="hands"
            width={400}
            height={200}
            className="w-auto h-auto"
          />
        </div>

        {/* CARD 3 */}
        <div className="border border-zinc-700 rounded-xl p-5 w-fit inline-flex flex-col gap-3">
          <Image
            src="/assets/Image/nural.png"
            alt="neural"
            width={400}
            height={200}
            className="w-auto h-auto"
          />
          <h1 className="text-xl font-medium">Digital-Watermarking</h1>
          <p className="text-sm text-zinc-400 max-w-xs">
            Detect removed provenance data instantly.
          </p>
        </div>

        {/* CARD 4 */}
        <div className="border border-zinc-700 rounded-xl p-5 w-fit inline-flex flex-col gap-3">
          <Image
            src="/assets/Image/security.png"
            alt="security"
            width={400}
            height={200}
            className="w-auto h-auto"
          />
          <h1 className="text-xl font-medium">Enterprise Grade Security</h1>
          <p className="text-sm text-zinc-400 max-w-xs">
            SOC2 Type II compliant secure containers.
          </p>
        </div>

      </div>
    </section>
  );
}
