"use client";

import { MessageCircle } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/utils";
import type { SiteData } from "@/lib/types";

export function FloatingWhatsApp({ data }: { data: SiteData }) {
  return (
    <a
      href={generateWhatsAppLink(data.contact.whatsapp, data.contact.defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a CARVEX no WhatsApp"
      className="fab"
    >
      <MessageCircle size={26} strokeWidth={1.8} />
    </a>
  );
}
