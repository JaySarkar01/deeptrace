"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, LogIn } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          <Link href="/" className="flex items-center gap-2 text-white font-semibold">
  <div className="flex items-center justify-center">
    <Image
      src="/assets/logo/Group.png"
      alt="DeepTrace Logo"
      width={25}
      height={25}
      className="object-contain"
    />
  </div>
  <span className="tracking-wide">DEEPTRACE</span>
</Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <Link href="#" className="hover:text-white">Technology</Link>
            <Link href="#" className="hover:text-white">API</Link>
            <Link href="#" className="hover:text-white">Enterprise</Link>
            <Link href="#" className="hover:text-white">Plans</Link>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button className="rounded-full border border-white/20 px-5 py-2 text-sm text-white hover:bg-white/10 transition">
              Log In
            </button>

            <button className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-black hover:bg-gray-200 transition">
              <LogIn size={16} />
              Start Analysis
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/95">
          <div className="flex flex-col gap-4 px-6 py-6 text-gray-300">
            <Link href="#" onClick={() => setOpen(false)}>Technology</Link>
            <Link href="#" onClick={() => setOpen(false)}>API</Link>
            <Link href="#" onClick={() => setOpen(false)}>Enterprise</Link>
            <Link href="#" onClick={() => setOpen(false)}>Plans</Link>

            <div className="mt-4 flex flex-col gap-3">
            <button className="rounded-full border border-white/20 bg-[#0F0E0F] px-5 py-2 text-white hover:bg-[#1a191a] transition">
  Log In
</button>


              <button className="rounded-full bg-white px-5 py-2 text-black font-medium">
                Start Analysis
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
