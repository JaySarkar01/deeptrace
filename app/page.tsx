import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Index from "@/components/mainpages/Index";
import Trusted from "@/components/mainpages/Trusted";
import UploadingPage from "@/components/mainpages/Upload";
import DeepfakeHero from "@/components/mainpages/Hero";
import Architecture from "@/components/mainpages/Architecture";
import Pricing from "@/components/mainpages/Pricing";
import Testimonials from "@/components/mainpages/Testimonial";
import Rtvr from "@/components/mainpages/Rtvr";
import Image from "next/image";
export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-[url('/assets/bg/Rectangle18.png')] bg-cover bg-center -z-10" />
        <div className="absolute inset-0 bg-[url('/assets/bg/Group7.png')] opacity-90 -z-10" />

        <Index />
      </section>

      <section className="relative bg-black">
        <Trusted />
      </section>

      <section className="relative">
        <UploadingPage />
      </section>

      <section>
        <DeepfakeHero />
      </section>

      <section>
        <Architecture />
      </section>

      <section>
        <Testimonials/>
      </section>

      <section>
        <Pricing/>
      </section>

       <section >
        <Rtvr/>
       </section>

       <footer className="bg-black text-white px-6 sm:px-10 lg:px-24 py-12">
 
  <div className="flex flex-col lg:flex-row lg:justify-between gap-12">
    
   
    <div className="max-w-sm">
      <div className="flex items-center gap-3 mb-6">
        <Image
          src="/assets/logo/Group.png"
          alt="Logo"
          width={36}
          height={36}
        />
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-wide pl-2 sm:pl-4">
          DEEPTRACE
        </h1>
      </div>

      <p className="text-white/60 text-sm leading-relaxed">
        Defending the authenticity of digital media with advanced neural networks.
      </p>
    </div>

    
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 lg:gap-28">
      
      <div>
        <h1 className="text-base sm:text-xl font-semibold mb-4 tracking-wide">
          PRODUCTS
        </h1>
        <div className="space-y-3 text-sm text-white/60">
          <p>Features</p>
          <p>Integration</p>
          <p>Pricing</p>
        </div>
      </div>

      <div>
        <h1 className="text-base sm:text-xl font-semibold mb-4 tracking-wide">
          COMPANY
        </h1>
        <div className="space-y-3 text-sm text-white/60">
          <p>About</p>
          <p>Blog</p>
        </div>
      </div>

      <div>
        <h1 className="text-base sm:text-xl font-semibold mb-4 tracking-wide">
          LEGAL
        </h1>
        <div className="space-y-3 text-sm text-white/60">
          <p>Privacy Policy</p>
          <p>Terms of services</p>
          <p>Security</p>
        </div>
      </div>

    </div>
  </div>

  <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
    <p className="text-xs sm:text-sm text-white/40 text-center sm:text-left">
      © 2026 DeepTrace Inc. All rights reserved.
    </p>

    <div className="flex gap-6 text-white/50">
      <FaXTwitter size={18} className="hover:text-white transition" />
      <FaGithub size={18} className="hover:text-white transition" />
      <FaLinkedinIn size={18} className="hover:text-white transition" />
    </div>
  </div>
</footer>

    </main>
  );
}
