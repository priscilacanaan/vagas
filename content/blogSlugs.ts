import type { Locale } from "@/lib/i18n";

// Endereço (slug) de cada artigo do blog em cada idioma. A chave liga as traduções do mesmo artigo.
// Fica separado dos artigos para o seletor de idioma não precisar carregar o texto inteiro.
export const blogSlugs = {
  guia: {
    pt: "como-encontrar-vagas-de-emprego-remoto",
    en: "how-to-find-remote-jobs",
    es: "como-encontrar-empleo-remoto",
  },
  curriculo: {
    pt: "curriculo-para-vaga-remota",
    en: "resume-for-remote-jobs",
    es: "curriculum-para-empleo-remoto",
  },
  "clt-pj": {
    pt: "trabalho-remoto-clt-ou-pj",
    en: "remote-work-in-brazil-clt-or-pj",
    es: "trabajo-remoto-en-brasil-clt-o-pj",
  },
  checklist: {
    pt: "checklist-preparo-vaga-remota",
    en: "remote-job-prep-checklist",
    es: "checklist-preparacion-empleo-remoto",
  },
  linkedin: {
    pt: "perfil-linkedin-para-vaga-remota",
    en: "linkedin-profile-for-remote-jobs",
    es: "perfil-linkedin-para-empleo-remoto",
  },
} satisfies Record<string, Record<Locale, string>>;

export type BlogKey = keyof typeof blogSlugs;

/** Acha a chave do artigo a partir do slug em qualquer idioma. */
export function blogKeyFromSlug(slug: string): BlogKey | undefined {
  return (Object.keys(blogSlugs) as BlogKey[]).find((k) => Object.values(blogSlugs[k]).includes(slug));
}
