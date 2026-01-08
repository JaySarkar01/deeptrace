"use client";
import Image from "next/image";
import { useRef } from "react";

export default function UploadingPage() {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return(
        <section className="relative overflow-hidden flex justify-center items-center w-full p-22">
                {/* Backgrounds */}
                <div className="absolute inset-0 bg-[url('/assets/bg/Rectangle18.png')] bg-cover bg-center -z-10" />
                <div className="absolute inset-0 bg-[url('/assets/bg/Group7.png')] opacity-90 -z-10" />
        
                {/* Content */}
                 <div
        className="relative w-full max-w-3xl rounded-2xl border border-white/10
                   bg-gradient-to-br from-[#0a0f16] to-[#05080d]
                   shadow-[0_0_40px_rgba(0,0,0,0.8)]
                   overflow-hidden"
      >
        {/* Header (Terminal style) */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
            <span className="h-3 w-3 rounded-full bg-green-500/70" />
          </div>
          <span className="text-xs text-blue-300/70 font-mono">
            scanner_module_v1.init()
          </span>
        </div>

        {/* Body */}
        <div className="px-6 py-10 flex flex-col items-center text-center gap-6">
          
          {/* Icon */}
          <div className="h-14 w-14 flex items-center justify-center rounded-xl
                          bg-white/5 border border-white/10">
                            <Image
                            src="/assets/logo/Group21.png"
                            alt="upload icon"
                             width={55}
      height={55}></Image>
          </div>

          {/* Title */}
          <h2 className="text-white text-lg sm:text-xl font-semibold">
            Drag media to analyze
          </h2>

          {/* Subtitle */}
          <p className="text-sm text-zinc-400 max-w-md">
            Supports Images (JPG, PNG), Video (MP4), or Audio (MP3).
          </p>

          {/* Upload Box */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="w-full max-w-xl cursor-pointer rounded-xl border border-dashed
                       border-blue-400/30 px-6 py-10
                       hover:border-blue-400/60 transition
                       bg-white/5"
          >
            <p className="text-sm text-blue-300/80">
              Click to browse or drop file
            </p>
          </div>

          {/* Hidden Input */}
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept=".jpg,.jpeg,.png,.mp4,.mp3"
          />

          {/* Footer text */}
          <p className="text-xs text-zinc-500">
            Max file size 50MB. Secure processing.
          </p>
        </div>
      </div>
              </section>
    )
}