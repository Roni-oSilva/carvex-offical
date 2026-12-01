import { Label, Sign } from "./Sign";
import type { SiteData } from "@/lib/types";

/** So a primeira frase de cada etapa. */
const primeiraFrase = (t: string) => (t.split(/(?<=[.!?])\s/)[0] ?? t).trim();

export function Process({ data }: { data: SiteData }) {
  const passos = data.process.steps.filter((s) => s.active);
  return (
    <section id="processo" className="block">
      <ul className="signs">
        <Label>02 // COMO FUNCIONA</Label>
        {passos.map((s, i) => (
          <Sign
            key={s.id}
            tone={i % 2 === 0 ? "lime" : "blue"}
            dir={i % 2 === 0 ? "l" : "r"}
            num={s.number}
            title={s.title}
            desc={primeiraFrase(s.description)}
            arrow={false}
            index={i}
          />
        ))}
      </ul>
    </section>
  );
}
