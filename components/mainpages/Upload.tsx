"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

type ScanState = "idle" | "uploading" | "scanning" | "done";
type Category = "Human" | "Object" | "Place" | "Document" | "Animal" | "Other";

export default function UploadingPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [state, setState] = useState<ScanState>("idle");
  const [category, setCategory] = useState<Category>("Human");
  const [confidence, setConfidence] = useState<number>(0);

  /* ---------------- Reset ---------------- */
  const resetAll = () => {
    setFile(null);
    setPreview(null);
    setProgress(0);
    setState("idle");
    setConfidence(0);
  };

  /* ---------------- File Handling ---------------- */
  const handleFile = (selected: File) => {
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setState("uploading");
    setProgress(0);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  };

  /* ---------------- Upload Simulation ---------------- */
  useEffect(() => {
    if (state !== "uploading") return;

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setState("scanning");
          return 100;
        }
        return p + 4;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [state]);

  useEffect(() => {
    if (state !== "scanning") return;

    const timeout = setTimeout(() => {
      setConfidence(Math.floor(70 + Math.random() * 25)); // fake AI score
      setState("done");
    }, 3000);

    return () => clearTimeout(timeout);
  }, [state]);

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-20 py-16">
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-[url('/assets/bg/Rectangle18.png')] bg-cover bg-center -z-10" />
      <div className="absolute inset-0 bg-[url('/assets/bg/Group7.png')] opacity-90 -z-10" />


      <div className="w-full max-w-md sm:max-w-xl lg:max-w-3xl rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a0f16] to-[#05080d] shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden">
    
        <div className="flex justify-between items-center px-4 py-3 border-b border-white/10">
          <div className="flex gap-2">
            <span className="h-3 w-3 bg-red-500/70 rounded-full" />
            <span className="h-3 w-3 bg-yellow-400/70 rounded-full" />
            <span className="h-3 w-3 bg-green-500/70 rounded-full" />
          </div>
          <span className="text-xs text-blue-300/70 font-mono hidden sm:block">
            scanner_module_v1.init()
          </span>
        </div>

        
        <div className="px-6 py-10 flex flex-col gap-6 items-center text-center">
         
          {!file && (
            <div className="h-14 w-14 flex items-center justify-center rounded-xl bg-white/5 border border-white/10">
              <Image
                src="/assets/logo/Group21.png"
                alt="upload icon"
                width={55}
                height={55}
              />
            </div>
          )}

          <h2 className="text-white text-lg font-semibold">
            {state === "scanning"
              ? "Analyzing media…"
              : state === "done"
                ? "Analysis complete"
                : "Drag media to analyze"}
          </h2>

        
          <p className="text-sm text-zinc-400 max-w-md">
            Supports Images (JPG, PNG), Video (MP4), or Audio (MP3).
          </p>
       
          {state === "idle" && (
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-cyan-500/5 to-blue-500/5 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-700/50 rounded-xl p-1 transition-all duration-300 hover:border-zinc-600/70 group-hover:shadow-xl group-hover:shadow-cyan-500/5">
                <div className="flex items-center">
                  <div className="pl-3 pr-2">
                    <svg
                      className="w-4 h-4 text-cyan-400/70"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                      />
                    </svg>
                  </div>

                  <div className="relative flex-1">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Category)}
                      className="w-full bg-transparent border-none pl-2 pr-10 py-2.5 text-white text-sm 
                       outline-none transition-all duration-300 cursor-pointer appearance-none
                       hover:text-cyan-100 focus:text-cyan-100"
                      style={{
                    
                        WebkitAppearance: "none",
                        MozAppearance: "none",
                        appearance: "none",
                      }}
                    >
                      <option
                        value=""
                        className="text-zinc-500"
                        disabled
                        hidden
                      >
                        Select category
                      </option>
                      {[
                        "Human",
                        "Object",
                        "Place",
                        "Document",
                        "Animal",
                        "Other",
                      ].map((c) => (
                        <option
                          key={c}
                          value={c}
                          className="bg-zinc-900 text-white"
                        >
                          {c}
                        </option>
                      ))}
                    </select>

                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg
                        className="w-4 h-4 text-zinc-500 transition-transform duration-300 group-hover:rotate-180 group-hover:text-cyan-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-zinc-800 text-xs text-zinc-300 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                Choose verification category
              </div>
            </div>
          )}

    
          {preview && (
            <div className="relative w-full max-w-sm rounded-xl overflow-hidden border border-white/10">
              {file?.type.startsWith("image") && (
                <>
                  <img src={preview} className="w-full object-cover" />
                  {state === "done" && (
                    <div className="absolute inset-0 pointer-events-none" />
                  )}
                </>
              )}
              {file?.type.startsWith("video") && (
                <video src={preview} controls className="w-full" />
              )}
              {file?.type.startsWith("audio") && (
                <audio src={preview} controls className="w-full p-3" />
              )}
            </div>
          )}

          {state === "idle" && (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={onDrop}
              className="flex flex-col justify-center items-center gap-5 w-full max-w-xl border border-dashed border-blue-400/30 rounded-xl px-6 py-10 cursor-pointer hover:border-blue-400/60 bg-white/5"
            >
              <Image
                src="/assets/logo/Group22.png"
                width={25}
                height={25}
                alt="Upload"
              />
              <p className="text-blue-300/80 text-sm">
                Click to browse or drop file
              </p>
            </div>
          )}
          <p className="text-xs text-zinc-500">
            Max file size 50MB. Secure processing.
          </p>
        
          {(state === "uploading" || state === "scanning") && (
            <div className="w-full max-w-xl">
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    state === "scanning"
                      ? "bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-pulse"
                      : "bg-blue-400"
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-zinc-400 mt-2">
                {state === "uploading"
                  ? `Uploading ${progress}%`
                  : "Scanning neural patterns…"}
              </p>
            </div>
          )}

          {state === "done" && (
            <div className="w-full max-w-xl rounded-xl border border-white/10 bg-black/40 p-6 text-left space-y-3">
              <h3 className="text-lg font-semibold text-white">
                Analysis Report
              </h3>
              <p className="text-sm text-zinc-400">
                Category: <span className="text-white">{category}</span>
              </p>
              <p className="text-sm text-zinc-400">
                Authenticity Confidence:
                <span className="ml-2 text-green-400 font-semibold">
                  {confidence}%
                </span>
              </p>
              <p className="text-xs text-zinc-500">
                Result generated using simulated neural forensic analysis.
              </p>
            </div>
          )}

          {state === "done" && (
            <button
              onClick={resetAll}
              className="mt-4 px-6 py-2 rounded-full bg-white text-black text-sm font-medium hover:opacity-90"
            >
              Reset & Scan Again
            </button>
          )}

        
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept=".jpg,.jpeg,.png,.mp4,.mp3"
            onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          />
        </div>
      </div>
    </section>
  );
}
