import Image from "next/image";

export default function DeepfakeHero() {
  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden flex justify-center items-center">
      
      {/* Background Glow */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-16">

        {/* LEFT */}
        <div>
          <h1 className="text-5xl font-medium leading-tight">
            deepfakes are <span className="text-gray-400">growing</span><br />
            faster than ever
          </h1>

          <p className="mt-6 text-gray-400 max-w-xl">
            Synthetic media is no longer just a novelty. It’s a weapon used for corporate fraud,
            identity theft, and market manipulation. Traditional verification methods are failing.
          </p>

          {/* Alert Cards */}
          <div className="mt-10 space-y-4">

  <div className="border border-gray-700 p-2 rounded-xl flex items-center gap-3 ">
    <div className="w-20 h-12 rounded-lg relative overflow-hidden">
      <Image
        src="/assets/Image/Founders.png"
        alt="Financial Fraud"
        fill
        className="object-cover"
      />
    </div>

    <div>
      <p className="font-semibold">Financial Fraud</p>
      <p className="text-sm text-gray-400">
        CEO voice cloning scams have cost companies millions in unauthorized transfers.
      </p>
    </div>
  </div>

  <div className="border border-gray-700 p-3 rounded-xl flex items-center gap-3">
    <div className="w-20 h-12 rounded-lg relative overflow-hidden">
      <Image
        src="/assets/Image/identitytheft.png"
        alt="Identity Theft"
        fill
        className="object-cover"
      />
    </div>

    <div>
      <p className="font-semibold">Identity Theft</p>
      <p className="text-sm text-gray-400">
        Biometric bypass attacks using deepfake video injection are rising exponentially.
      </p>
    </div>
  </div>

</div>

        </div>

        {/* RIGHT */}
<div className="grid grid-cols-2 gap-6 items-center">

  {/* Left Image (slightly up) */}
  <div className="relative w-full aspect-[4/5] -translate-y-4 sm:-translate-y-6">
    <Image
      src="/assets/Image/300.png"
      alt="300% Increase"
      fill
      className="object-contain"
      priority
    />
  </div>

  {/* Right Image (slightly down) */}
  <div className="relative w-full aspect-[4/5] translate-y-4 sm:translate-y-6">
    <Image
      src="/assets/Image/1in4.png"
      alt="1 in 4"
      fill
      className="object-contain"
    />
  </div>

</div>

      </div>
    </section>
  );
}
