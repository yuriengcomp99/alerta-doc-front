import { API_URL } from "./config";
import type { DocumentStatus } from "./types";

export function documentFileUrl(fileUrl: string | null): string | null {
  if (!fileUrl) return null;
  if (fileUrl.startsWith("http")) return fileUrl;
  return `${API_URL}${fileUrl}`;
}

export function formatDate(value: string | null): string {
  if (!value) return "—";
  const date = value.includes("T") ? new Date(value) : new Date(`${value}T12:00:00`);
  return date.toLocaleDateString("pt-BR");
}

export function formatDateTime(value: string): string {
  return new Date(value).toLocaleString("pt-BR");
}

const STATUS_LABELS: Record<DocumentStatus, string> = {
  DRAFT: "Rascunho",
  PENDING: "Pendente",
  APPROVED: "Aprovado",
  REJECTED: "Rejeitado",
};

export function statusLabel(status: DocumentStatus): string {
  return STATUS_LABELS[status];
}

const STATUS_STYLES: Record<DocumentStatus, string> = {
  DRAFT:
    "bg-slate-100 text-slate-700 ring-slate-200/80 dark:bg-slate-700 dark:text-slate-200 dark:ring-slate-600/80",
  PENDING:
    "bg-amber-50 text-amber-800 ring-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/80",
  APPROVED:
    "bg-emerald-50 text-emerald-800 ring-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/80",
  REJECTED:
    "bg-red-50 text-red-700 ring-red-200/80 dark:bg-red-950/60 dark:text-red-300 dark:ring-red-800/80",
};

export function statusBadgeClass(status: DocumentStatus): string {
  return STATUS_STYLES[status];
}
