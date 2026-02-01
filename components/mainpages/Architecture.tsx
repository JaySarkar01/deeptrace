import Image from "next/image";

export default function Architecture() {
  return (
    <section className="bg-black text-white py-12 md:py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto mb-12 md:mb-16 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          Architecture <span className="text-zinc-400">of Truth</span>
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto">
          Our proprietary engine combines frame-by-frame analysis with audio
          spectrography.
        </p>
      </div>

      <div className="max-w-6xl mx-auto mb-12 md:mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="border border-zinc-800 rounded-xl p-5 md:p-6 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors duration-300 flex flex-col">
            <h2 className="text-lg md:text-xl font-medium mb-2">
              Multi-Modal Detection
            </h2>
            <p className="text-sm text-zinc-400 mb-4 flex-grow">
              We analyze audio waveforms and sync-discrepancies.
            </p>
            <div className="relative w-full h-40 md:h-48 mt-auto">
              <Image
                src="/assets/Image/waves.png"
                alt="wave"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
          </div>

          <div className="border border-zinc-800 rounded-xl p-5 md:p-6 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors duration-300 flex flex-col">
            <h2 className="text-lg md:text-xl font-medium mb-2">
              Real-Time API
            </h2>
            <p className="text-sm text-zinc-400 mb-2 flex-grow">
              Integrate directly into your pipeline.
            </p>
            <code className="text-xs text-green-400 font-mono bg-black/50 p-2 rounded mb-4">
              POST /v1/scan
            </code>
            <div className="relative w-full h-40 md:h-48">
              <Image
                src="/assets/Image/hands.png"
                alt="hands"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
          </div>

          <div className="border border-zinc-800 rounded-xl p-5 md:p-6 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors duration-300 flex flex-col">
            <div className="relative w-full h-40 md:h-48 mb-4">
              <Image
                src="/assets/Image/nural.png"
                alt="neural"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <h2 className="text-lg md:text-xl font-medium mb-2">
              Digital-Watermarking
            </h2>
            <p className="text-sm text-zinc-400">
              Detect removed provenance data instantly.
            </p>
          </div>

          <div className="border border-zinc-800 rounded-xl p-5 md:p-6 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors duration-300 flex flex-col">
            <div className="relative w-full h-40 md:h-48 mb-4">
              <Image
                src="/assets/Image/security.png"
                alt="security"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <h2 className="text-lg md:text-xl font-medium mb-2">
              Enterprise Grade Security
            </h2>
            <p className="text-sm text-zinc-400">
              SOC2 Type II compliant secure containers.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <div className="border border-zinc-800 rounded-xl p-6 md:p-8 bg-gradient-to-br from-zinc-900/40 to-black/40 hover:from-zinc-900/60 hover:to-black/60 transition-all duration-300">
            <div className="flex flex-col h-full">
              <div className="mb-4 p-3 bg-zinc-800/50 rounded-lg w-fit">
                <Image
                  src="/assets/Image/Vector.png"
                  width={28}
                  height={28}
                  alt="Enterprise Security Icon"
                  className="w-7 h-7"
                />
              </div>
              <h2 className="text-xl md:text-2xl font-bold mb-4">
                For Enterprise Security
              </h2>
              <p className="text-zinc-300 mb-6 flex-grow">
                Prevent CEO fraud and social engineering attacks. Verify
                identity in video calls and secure your internal communications
                against synthetic injection.
              </p>
              <button className="group bg-white text-black font-medium px-5 rounded-full hover:bg-zinc-200 transition-colors duration-300 w-fit flex items-center gap-2 justify-center h-10 leading-none">
                Secure Your Org.
                <Image
                  src="/assets/logo/uparrow.png"
                  width={30}
                  height={30}
                  alt="Arrow"
                  className="self-center group-hover:translate-x-1 transition-transform duration-300"
                />
              </button>
            </div>
          </div>

          <div className="border border-zinc-800 rounded-xl p-6 md:p-8 bg-gradient-to-br from-zinc-900/40 to-black/40 hover:from-zinc-900/60 hover:to-black/60 transition-all duration-300">
            <div className="flex flex-col h-full">
              <div className="mb-4 p-3 bg-zinc-800/50 rounded-lg w-fit">
                <Image
                  src="/assets/Image/Group.png"
                  width={28}
                  height={28}
                  alt="Journalism Icon"
                  className="w-7 h-7"
                />
              </div>
              <h2 className="text-xl md:text-2xl font-bold mb-4">
                For Journalism & Media
              </h2>
              <p className="text-zinc-300 mb-6 flex-grow">
                Verify user-generated content before broadcast. Protect your
                reputation by ensuring sources are authentic and unmodified.
              </p>
              <button className="group bg-white text-black font-medium px-5 rounded-full hover:bg-zinc-200 transition-colors duration-300 w-fit flex items-center gap-2 justify-center h-10 leading-none">
                View Plans
                <Image
                  src="/assets/logo/uparrow.png"
                  width={30}
                  height={30}
                  alt="Arrow"
                  className="self-center group-hover:translate-x-1 transition-transform duration-300"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
