import Index from "@/components/mainpages/Index"; 
import Trusted from "@/components/mainpages/Trusted";
import UploadingPage from "@/components/mainpages/Upload";
import DeepfakeHero from "@/components/mainpages/Hero";
import Architecture from "@/components/mainpages/Architecture";
export default function Home() {
  return (
    <main>
      {/* INDEX SECTION */}
      <section className="relative overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-[url('/assets/bg/Rectangle18.png')] bg-cover bg-center -z-10" />
        <div className="absolute inset-0 bg-[url('/assets/bg/Group7.png')] opacity-90 -z-10" />

        {/* Content */}
        <Index />
      </section>

      {/* TRUSTED SECTION */}
      <section className="relative bg-black">
        <Trusted />
      </section>

      <section className="relative">
        <UploadingPage/>
      </section>

      <section>
        <DeepfakeHero/>
      </section>

     <section className="p-0 m-0">

        <Architecture/>
      </section>
    </main>
  );
}
