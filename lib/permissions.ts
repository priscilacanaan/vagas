"use client";

// Permissões personalizadas dos perfis (no banco). O painel carrega antes de mostrar o menu.
import type { CustomPermissions } from "@/content/admin";
import { createRemoteStore } from "@/lib/remoteStore";

export const permissionsStore = createRemoteStore<CustomPermissions>("/api/permissions", "permissions", {});
