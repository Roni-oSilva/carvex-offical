import { generateWhatsAppLink } from "@/lib/utils";
import type { SiteData } from "@/lib/types";

export function Cta({ data }: { data: SiteData }) {
  const c = data.contact;
  const wa = generateWhatsAppLink(c.whatsapp, c.defaultMessage);
  return (
    <section id="contato" className="block">
      <div className="cta">
        <small>03 // CONTATO</small>
        <h2>Vamos conversar?</h2>
        <p>{c.title}</p>
        <a className="btn gold" href={wa} target="_blank" rel="noopener noreferrer">
          Chamar no WhatsApp · {c.whatsappLabel}
        </a>
      </div>
    </section>
  );
}
