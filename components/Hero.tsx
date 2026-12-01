import { DiamondMark } from "./ui/logo";
import { Sign } from "./Sign";
import { generateWhatsAppLink } from "@/lib/utils";
import type { SiteData } from "@/lib/types";

/** Placa de titulo, com selo da marca, e duas placas de acao. */
export function Hero({ data }: { data: SiteData }) {
  const wa = generateWhatsAppLink(data.contact.whatsapp, data.contact.defaultMessage);
  return (
    <section id="inicio" className="block">
      <ul className="signs">
        <li className="item hero-item">
          <div className="sign hero lime">
            <span className="sticker" aria-hidden>
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
                </defs>
                <circle cx="60" cy="60" r="58" fill="#e9eeff" stroke="#1a3cdc" strokeWidth="2" />
                <circle cx="60" cy="60" r="31" fill="none" stroke="#1a3cdc" strokeWidth="1.5" />
                <text fontSize="10" fontWeight="700" fill="#1a3cdc">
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
          </div>
        </li>
        <Sign tone="blue" dir="r" href={wa} external title={data.hero.primaryCta} index={1} />
        <Sign tone="lime" dir="l" href="#servicos" title={data.hero.secondaryCta} index={2} />
      </ul>
    </section>
  );
}
