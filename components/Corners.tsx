import type { SiteData } from "@/lib/types";

/** Cantos do cartaz: textos pequenos em azul, no topo e no rodape. */
export function TopCorners({ data }: { data: SiteData }) {
  return (
    <div className="corner top">
      <span className="c-l">{data.brand.name} // TECNOLOGIA</span>
      <span className="c-c">MARABÁ // PARÁ</span>
      <span className="c-r">BRASIL</span>
    </div>
  );
}

export function BottomCorners({ data }: { data: SiteData }) {
  const c = data.contact;
  return (
    <div className="corner bottom">
      <span className="c-l">
        <span>CRIADO POR</span>
        <span>{data.brand.name} TECHNOLOGY</span>
      </span>
      <span className="c-c">
        <a href={`mailto:${c.email}`}>{c.email}</a>
      </span>
      <span className="c-r">
        <a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer">{c.whatsappLabel}</a>
        <a href={`https://instagram.com/${c.instagram}`} target="_blank" rel="noopener noreferrer">@{c.instagram}</a>
      </span>
    </div>
  );
}
