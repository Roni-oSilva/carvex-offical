import { Label, Sign } from "./Sign";
import { generateWhatsAppLink } from "@/lib/utils";
import type { SiteData } from "@/lib/types";

export function Services({ data }: { data: SiteData }) {
  const itens = data.services.items.filter((s) => s.active);
  return (
    <section id="servicos" className="block">
      <ul className="signs">
        <Label>01 // O QUE FAZEMOS</Label>
        {itens.map((s, i) => (
          <Sign
            key={s.id}
            tone={i % 2 === 0 ? "blue" : "lime"}
            dir={i % 2 === 0 ? "r" : "l"}
            num={String(i + 1).padStart(2, "0")}
            title={s.shortName}
            desc={s.description}
            tag={s.leadTime}
            href={generateWhatsAppLink(data.contact.whatsapp, s.whatsappMessage)}
            external
            index={i}
          />
        ))}
      </ul>
    </section>
  );
}
