// Regras das vagas que valem no navegador e no servidor (sem "use client").
import type { Job } from "@/content/data";

/** Vagas com mais de 30 dias no site saem do ar e vão para o arquivo, para o superadmin analisar. */
export const ARCHIVE_AFTER_DAYS = 30;
const DAY = 86_400_000;

/** Desde quando a vaga está no ar: a inclusão, ou a última vez que foi republicada no arquivo. */
export const liveSince = (j: Job) => j.republishedAt ?? j.createdAt;
export const daysLive = (j: Job, now = Date.now()) => Math.floor((now - liveSince(j)) / DAY);
export const isArchived = (j: Job, now = Date.now()) => now - liveSince(j) > ARCHIVE_AFTER_DAYS * DAY;
/** Aparece no site: aberta e com até 30 dias. */
export const isPublic = (j: Job, now = Date.now()) => j.status === "aberta" && !isArchived(j, now);

