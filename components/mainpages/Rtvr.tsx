import Image from "next/image";

export default function Rtvr(){
    return(
        <div className="relative flex flex-col items-center justify-center gap-6 py-20 px-10 text-center overflow-hidden bg-black text-white h-full font-medium">
             <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/20 blur-[120px]" />
            <h1 className="text-4xl">Ready to <span className="text-zinc-300">verify Reality?</span></h1>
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
        </div>
    )
}