import { DiamondMark } from "./ui/logo";
import { generateWhatsAppLink } from "@/lib/utils";
import type { SiteData } from "@/lib/types";

export function Hero({ data }: { data: SiteData }) {
  const wa = generateWhatsAppLink(data.contact.whatsapp, data.contact.defaultMessage);
  return (
    <section id="inicio" className="block">
      <div className="hero">
        <span className="sticker" aria-hidden>
          <svg viewBox="0 0 120 120">
            <defs>
              <path id="ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
            </defs>
            <circle cx="60" cy="60" r="58" fill="#fff6dc" stroke="#2a1d00" strokeWidth="2" />
            <circle cx="60" cy="60" r="31" fill="none" stroke="#2a1d00" strokeWidth="1.5" />
            <text fontSize="10" fontWeight="700" fill="#2a1d00">
              <textPath href="#ring" textLength="268" lengthAdjust="spacing">
                CARVEX TECHNOLOGY · BRASIL · 2026 ·
              </textPath>
            </text>
          </svg>
          <DiamondMark className="diamond" />
        </span>
        <small>{data.hero.label}</small>
        <h1>{data.brand.name}</h1>
        <p className="lead">{data.hero.title}</p>
        <p className="sub">{data.hero.description}</p>
        <div className="actions">
          <a className="btn dark" href={wa} target="_blank" rel="noopener noreferrer">
            {data.hero.primaryCta}
          </a>
          <a className="btn ghost" href="#servicos">
            {data.hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
