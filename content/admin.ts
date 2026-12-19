// Perfis e permissões do painel. As contas e senhas ficam no banco (tabela users), nunca no código.

export type Role = "Superadmin" | "Gestor" | "Recrutador";

export type Permission =
  | "vagas.editar"
  | "vagas.excluir"
  | "vagas.arquivo"
  | "candidatos.distribuir"
  | "candidatos.arquivados"
  | "metas.ver"
  | "metas.editar"
  | "relatorios"
  | "publicidade"
  | "equipe"
  | "permissoes";

export const permissionInfo: { key: Permission; label: string }[] = [
  { key: "vagas.editar", label: "Cadastrar e editar vagas" },
  { key: "vagas.excluir", label: "Excluir vagas" },
  { key: "vagas.arquivo", label: "Analisar o arquivo de vagas (mais de 30 dias)" },
  { key: "candidatos.distribuir", label: "Ver todos os candidatos e distribuir entre recrutadores" },
  { key: "candidatos.arquivados", label: "Ver e reativar candidatos arquivados" },
  { key: "metas.ver", label: "Ver metas e ranking da equipe" },
  { key: "metas.editar", label: "Definir metas da equipe" },
  { key: "relatorios", label: "Ver relatórios (vagas, prazos, cliques e candidaturas)" },
  { key: "publicidade", label: "Gerir publicidade (banners e AdSense)" },
  { key: "equipe", label: "Gerir equipe (usuários)" },
  { key: "permissoes", label: "Definir permissões" },
];

export const allPermissions: Permission[] = permissionInfo.map((p) => p.key);

export const defaultRolePermissions: Record<Role, Permission[]> = {
  Superadmin: allPermissions,
  Gestor: ["vagas.editar", "vagas.excluir", "candidatos.distribuir", "candidatos.arquivados", "metas.ver", "metas.editar", "relatorios", "publicidade"],
  Recrutador: ["vagas.editar", "metas.ver"],
};

/** Só o superadmin tem estas: perfis personalizados nunca as recebem. */
export const superadminOnly: Permission[] = ["equipe", "permissoes", "vagas.arquivo"];
export type CustomPermissions = Partial<Record<Role, Permission[]>>;

/** Personalizações do superadmin (vêm do banco; o painel carrega ao abrir). */
let customPermissions: CustomPermissions = {};
export const setCustomPermissions = (value: CustomPermissions) => void (customPermissions = value ?? {});

export function can(role: string | undefined, permission: Permission): boolean {
  if (!role || !(role in defaultRolePermissions)) return false;
  if (role === "Superadmin") return true;
  if (superadminOnly.includes(permission)) return false;
  return (customPermissions[role as Role] ?? defaultRolePermissions[role as Role]).includes(permission);
}
