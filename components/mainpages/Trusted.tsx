export default function TrustedText() {
  return (
    <section className="relative w-full py-10">
      
      {/* Top subtle divider */}
      <div className="absolute top-0 left-0 w-full h-px 
                      bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="flex flex-col items-center gap-8">
        
        {/* Heading */}
        <span className="text-sm text-blue-200/70 tracking-wide">
          Trusted by defense, media and tech leaders
        </span>

        {/* Brand names */}
        <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8
                        text-zinc-500 text-xl sm:text-2xl font-semibold">
          
          <span className="opacity-70">ACME Corp</span>
          <span className="opacity-70">GlobalNews</span>
          <span className="opacity-70">StarkInd</span>
          <span className="opacity-70 italic">Veritas</span>
          <span className="opacity-60 tracking-[0.4em] font-light">
            ORBITAL
          </span>
        </div>
      </div>
    </section>
  );
}
