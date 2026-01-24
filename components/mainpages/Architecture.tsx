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

      <div className="flex flex-col-2 w-5xl m-10 gap-10">
        <div className="border border-zinc-700 rounded-xl p-5 items-start w-fit inline-flex flex-col gap-3">
          <div>
            <Image
            src="/assets/Image/Vector.png"
            width={30}
            height={30}
            alt="Vector"
            />
          </div>
          <h1>For Enterprise Security</h1>
          <p>Prevent CEO fraud and social engineering attacks. Verify identity in video calls and secure your internal communications against synthetic injection.</p>
          <button>Secure Your Org.</button>
        </div>
        <div className="border border-zinc-700 rounded-xl p-5 w-fit inline-flex items-start flex-col gap-3">
          <div>
            <Image
            src="/assets/Image/Group.png"
            width={30}
            height={30}
            alt="Vector"
            />
          </div>
          <h1>For Journalism & Media</h1>
          <p>Verify user-generated content before broadcast. Protect your reputation by ensuring sources are authentic and unmodified.</p>
          <button className="text-black bg-white rounded-2xl px-8 flex items-start justify-center">View Plans</button>
        </div>
      </div>
    </section>
  );
}
