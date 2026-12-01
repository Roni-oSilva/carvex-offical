import { Card, Label } from "./Card";
import type { SiteData } from "@/lib/types";

/** So a primeira frase de cada etapa. */
const primeiraFrase = (t: string) => (t.split(/(?<=[.!?])\s/)[0] ?? t).trim();

export function Process({ data }: { data: SiteData }) {
  const passos = data.process.steps.filter((s) => s.active);
  return (
    <section id="processo" className="block">
      <Label>02 // COMO FUNCIONA</Label>
      <ul className="grid g4">
        {passos.map((s, i) => (
          <Card key={s.id} tone="light" num={s.number} title={s.title} desc={primeiraFrase(s.description)} arrow={false} index={i} />
        ))}
      </ul>
    </section>
  );
}
