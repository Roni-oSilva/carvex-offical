import { Card, Label } from "./Card";
import { generateWhatsAppLink } from "@/lib/utils";
import type { SiteData } from "@/lib/types";

export function Services({ data }: { data: SiteData }) {
  const itens = data.services.items.filter((s) => s.active);
  return (
    <section id="servicos" className="block">
      <Label>01 // O QUE FAZEMOS</Label>
      <ul className="grid g3">
        {itens.map((s, i) => (
          <Card
            key={s.id}
            tone={i % 2 === 0 ? "dark" : "gold"}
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
