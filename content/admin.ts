// Contas e permissões do painel — MODO DEMONSTRAÇÃO.
// Estas contas ficam visíveis no código do navegador, então NÃO são segurança de verdade.
// Na fase de backend o login passa para um serviço com senha protegida no servidor.

export type Role = "Superadmin" | "Gestor" | "Recrutador";

export type AdminUser = { id: string; name: string; email: string; password: string; role: Role; active: boolean };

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
export const PERMISSIONS_KEY = "vb-permissoes-v1";

function readCustom(): Partial<Record<Role, Permission[]>> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(PERMISSIONS_KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

export function can(role: string | undefined, permission: Permission): boolean {
  if (!role || !(role in defaultRolePermissions)) return false;
  if (role === "Superadmin") return true;
  if (superadminOnly.includes(permission)) return false;
  return (readCustom()[role as Role] ?? defaultRolePermissions[role as Role]).includes(permission);
}

const user = (n: number, name: string, email: string, role: Role): AdminUser => ({
  id: `u${n}`,
  name,
  email: `${email}@demo.vagasbelem.com`,
  password: "belem2026",
  role,
  active: true,
});

export const demoUsers: AdminUser[] = [
  user(1, "Diretoria (Superadmin)", "superadmin", "Superadmin"),
  user(2, "Gestão de Talentos", "gestor", "Gestor"),
  user(3, "Ana Recrutadora", "recrutador", "Recrutador"),
  user(4, "Bruno Recrutador", "recrutador2", "Recrutador"),
  user(5, "Carla Souza", "recrutador3", "Recrutador"),
  user(6, "Diego Ramos", "recrutador4", "Recrutador"),
];
