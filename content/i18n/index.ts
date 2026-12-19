import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { es } from "./es";
import { pt, type Messages } from "./pt";

export type { Messages };

const messages: Record<Locale, Messages> = { pt, en, es };
export const getMessages = (locale: Locale): Messages => messages[locale];

// Os valores das vagas (área, nível, modalidade, contrato, local) ficam gravados em português.
// Aqui só traduzimos o que aparece na tela; os filtros continuam usando o valor em português.
const valueLabels: Record<Exclude<Locale, "pt">, Record<string, string>> = {
  en: {
    Administrativo: "Administrative",
    Atendimento: "Customer service",
    "Comércio e Vendas": "Sales and retail",
    "Construção Civil": "Construction",
    Educação: "Education",
    Gastronomia: "Food service",
    Logística: "Logistics",
    Saúde: "Healthcare",
    Tecnologia: "Technology",
    "Turismo e Hotelaria": "Tourism and hospitality",
    Estágio: "Internship",
    Júnior: "Junior",
    Pleno: "Mid-level",
    Sênior: "Senior",
    "Sem experiência": "No experience",
    "Não informado": "Not specified",
    Presencial: "On-site",
    Híbrido: "Hybrid",
    Remoto: "Remote",
    "A confirmar": "To be confirmed",
    "Jovem Aprendiz": "Apprentice",
    Temporário: "Temporary",
    "Tempo integral": "Full-time",
    "Meio período · 4h por dia": "Part-time · 4 hours a day",
  },
  es: {
    Atendimento: "Atención al cliente",
    "Comércio e Vendas": "Comercio y ventas",
    "Construção Civil": "Construcción",
    Educação: "Educación",
    Gastronomia: "Gastronomía",
    Saúde: "Salud",
    Tecnologia: "Tecnología",
    "Turismo e Hotelaria": "Turismo y hotelería",
    Estágio: "Prácticas",
    Júnior: "Junior",
    Pleno: "Semi senior",
    Sênior: "Senior",
    "Sem experiência": "Sin experiencia",
    "Não informado": "No informado",
    Híbrido: "Híbrido",
    "A confirmar": "Por confirmar",
    "Jovem Aprendiz": "Aprendiz",
    Temporário: "Temporal",
    "Tempo integral": "Tiempo completo",
    "Meio período · 4h por dia": "Medio tiempo · 4 h al día",
  },
};

// Palavras que aparecem no campo "local" das vagas.
const placeLabels: Record<Exclude<Locale, "pt">, Record<string, string>> = {
  en: {
    "A confirmar": "To be confirmed",
    "América Latina": "Latin America",
    Brasil: "Brazil",
    Canadá: "Canada",
    "Colúmbia Britânica": "British Columbia",
    EUA: "USA",
    Ontário: "Ontario",
    " ou ": " or ",
  },
  es: {
    "A confirmar": "Por confirmar",
    "América Latina": "América Latina",
    "Colúmbia Britânica": "Columbia Británica",
    EUA: "EE. UU.",
    Ontário: "Ontario",
    " ou ": " o ",
  },
};

/** Traduz um valor de vaga (área, nível, modalidade, contrato) para exibição. */
export function valueLabel(locale: Locale, value: string) {
  if (locale === "pt") return value;
  return valueLabels[locale][value] ?? value;
}

/** Traduz as palavras conhecidas do local da vaga ("Toronto, Ontário, Canadá" -> "Toronto, Ontario, Canada"). */
export function placeLabel(locale: Locale, place: string) {
  if (locale === "pt") return place;
  const map = placeLabels[locale];
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  const pattern = new RegExp(keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");
  return place.replace(pattern, (m) => map[m] ?? m);
}
