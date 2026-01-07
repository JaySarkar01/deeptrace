import Index from "@/components/mainpages/Index";
export default function Home() {
  return (
    <main>
      <section>
        <div className="absolute inset-0 bg-[url('/assets/bg/Rectangle18.png')] bg-cover bg-center" />
<div className="absolute inset-0 bg-[url('/assets/bg/Group7.png')] opacity-30" />

         <div className="relative z-10">
          <Index />
        </div>
      </section>
    </main>
  );
}
