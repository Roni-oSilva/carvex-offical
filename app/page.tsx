import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";
import { TopCorners, BottomCorners } from "@/components/Corners";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { getSiteData } from "@/lib/conteudo";

export default function IndexPage() {
  const data = getSiteData();
  return (
    <div className="page">
      <TopCorners data={data} />

      <main className="stage">
        {/* o poste atravessa a pagina inteira; cada secao e um conjunto de placas */}
        <div className="pole" aria-hidden="true" />
        <Hero data={data} />
        <Services data={data} />
        <Process data={data} />
        <Cta data={data} />
      </main>

      <div>
        <BottomCorners data={data} />
        <Footer data={data} />
      </div>
      <FloatingWhatsApp data={data} />
    </div>
  );
}
