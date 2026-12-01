import { Label, Sign } from "./Sign";
import { generateWhatsAppLink } from "@/lib/utils";
import type { SiteData } from "@/lib/types";

export function Cta({ data }: { data: SiteData }) {
  const c = data.contact;
  const wa = generateWhatsAppLink(c.whatsapp, c.defaultMessage);
  return (
    <section id="contato" className="block">
      <ul className="signs">
        <Label>03 // CONTATO</Label>
        <Sign tone="blue" dir="r" title="Vamos conversar?" desc={c.title} arrow={false} />
        <Sign tone="lime" dir="l" href={wa} external title="Chamar no WhatsApp" desc={c.whatsappLabel} index={1} />
      </ul>
    </section>
  );
}
