import { Check } from "lucide-react";
import { adPositions } from "@/content/ads";

// Opções de anúncio para empresas e marcas. Valores sob consulta.
const options = [
  {
    name: "Vaga em destaque",
    items: ["Sua vaga aparece no topo da lista", "Selo de destaque no cartão", "Vale por 15 dias"],
  },
  {
    name: "Pacote de vagas",
    items: ["Várias vagas publicadas de uma vez", "Destaque em todas as vagas do pacote", "Relatório de visualizações e candidaturas"],
  },
  {
    name: "Banner na página",
    items: adPositions.map((p) => `${p.label} (${p.size} px)`),
  },
];

export default function AdvertisePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 text-ink-700">
      <header>
        <h1 className="font-display text-3xl text-ink-900 md:text-4xl">Anuncie no Vagas Remotas</h1>
        <p className="mt-2 max-w-2xl">Coloque sua empresa, curso ou serviço na frente de quem procura trabalho remoto.</p>
      </header>

      <section aria-labelledby="opcoes" className="grid gap-4 md:grid-cols-3">
        {options.map((o) => (
          <div key={o.name} className="rounded-[var(--radius-card)] bg-paper-raised p-6 shadow-soft">
            <h2 className="font-display text-2xl text-ink-900">{o.name}</h2>
            <p className="mt-1 text-sm text-brand-600">Valor sob consulta</p>
            <ul className="mt-4 space-y-2 text-sm">
              {o.items.map((i) => (
                <li key={i} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="regras" className="space-y-2 text-sm">
        <h2 id="regras" className="font-display text-xl text-ink-900">Regras</h2>
        <p>Para contratar, fale com a nossa equipe. Anúncios que cobram do candidato ou sejam discriminatórios não são aceitos.</p>
      </section>
    </div>
  );
}
