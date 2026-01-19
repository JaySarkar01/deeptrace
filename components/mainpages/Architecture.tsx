import Image from "next/image";

export default function Architecture() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-16">
      
      {/* HEADER */}
      <div className="max-w-4xl mb-14">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Architecture <span className="text-zinc-400">of Truth</span>
        </h1>
        <p className="text-zinc-400 text-lg">
          Our proprietary engine combines frame-by-frame analysis with audio
          spectrography.
        </p>
      </div>

   <div className="grid grid-cols-2 gap-4 overflow-hidden">

  <div className="relative h-48">
    <Image
      src="/assets/Image/Frame611.png"
      alt="Multi modal detection"
      fill
      className="object-contain"
    />
  </div>

  <div className="relative h-48">
    <Image
      src="/assets/Image/Frame612.png"
      alt="Real time API"
      fill
      className="object-contain"
    />
  </div>

  <div className="relative h-48">
    <Image
      src="/assets/Image/Group30.png"
      alt="Digital watermarking"
      fill
      className="object-contain"
    />
  </div>

  <div className="relative h-48">
    <Image
      src="/assets/Image/Rectangle33.png"
      alt="Enterprise security"
      fill
      className="object-contain"
    />
  </div>

</div>


    </section>
  );
}
