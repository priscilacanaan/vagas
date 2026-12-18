"use client";

import { AdminShell, PageTitle, ghost } from "@/components/admin/AdminShell";
import { PERMISSIONS_KEY, defaultRolePermissions, permissionInfo, superadminOnly, type Permission, type Role } from "@/content/admin";
import { createLocalStore } from "@/lib/localStore";

const store = createLocalStore<Partial<Record<Role, Permission[]>>>(PERMISSIONS_KEY, {});
const roles: Role[] = ["Gestor", "Recrutador"];

export default function PermissionsPage() {
  return <AdminShell active="permissoes" requires="permissoes">{() => <Board />}</AdminShell>;
}

function Board() {
  const { value: custom, save } = store.useValue();
  const of = (r: Role) => custom[r] ?? defaultRolePermissions[r];
  const toggle = (r: Role, p: Permission) => save({ ...custom, [r]: of(r).includes(p) ? of(r).filter((x) => x !== p) : [...of(r), p] });
  return (
    <>
      <PageTitle title="Permissões" text="O superadmin sempre tem tudo. Mudanças valem no próximo acesso da pessoa ao painel.">
        <button type="button" onClick={() => store.reset()} className={ghost}>Restaurar padrão</button>
      </PageTitle>
      <div className="mt-6 overflow-x-auto rounded-[var(--radius-card)] bg-paper-raised shadow-soft">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="border-b border-sand-200 text-xs text-ink-500">
            <tr><th className="px-4 py-3">Permissão</th>{roles.map((r) => <th key={r} className="py-3 text-center">{r}</th>)}</tr>
          </thead>
          <tbody>
            {permissionInfo.map(({ key, label }) => (
              <tr key={key} className="border-b border-sand-100 last:border-0">
                <td className="px-4 py-3">{label}</td>
                {roles.map((r) => (
                  <td key={r} className="py-3 text-center">
                    {superadminOnly.includes(key) ? <span className="text-xs text-ink-500">só superadmin</span> : (
                      <input type="checkbox" checked={of(r).includes(key)} onChange={() => toggle(r, key)} aria-label={`${label} para ${r}`} className="size-4" />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
