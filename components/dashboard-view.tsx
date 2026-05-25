import {
  Bell,
  Calendar,
  ExternalLink,
  FileText,
  FolderOpen,
  Loader2,
  LogOut,
  Plus,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import type { AuthUser, Document, Notification } from "@/lib/types";
import {
  documentFileUrl,
  formatDate,
  formatDateTime,
  statusBadgeClass,
  statusLabel,
} from "@/lib/utils";

export type DashboardViewProps = {
  user: AuthUser;
  documents: Document[];
  loadingDocs: boolean;
  showForm: boolean;
  title: string;
  description: string;
  expiresAt: string;
  file: File | null;
  creating: boolean;
  panelOpen: boolean;
  notifications: Notification[];
  unreadTotal: number;
  loadingNotifications: boolean;
  panelRef: React.RefObject<HTMLDivElement | null>;
  onToggleForm: () => void;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onExpiresAtChange: (value: string) => void;
  onFileChange: (file: File | null) => void;
  onCreate: (event: React.FormEvent) => void;
  onDelete: (id: string) => void;
  onToggleNotifications: () => void;
  onLogout: () => void;
};

export function DashboardView({
  user,
  documents,
  loadingDocs,
  showForm,
  title,
  description,
  expiresAt,
  file,
  creating,
  panelOpen,
  notifications,
  unreadTotal,
  loadingNotifications,
  panelRef,
  onToggleForm,
  onTitleChange,
  onDescriptionChange,
  onExpiresAtChange,
  onFileChange,
  onCreate,
  onDelete,
  onToggleNotifications,
  onLogout,
}: DashboardViewProps) {
  const displayName = user.name?.trim() || user.email.split("@")[0];

  return (
    <div className="min-h-full bg-background">
      <header className="sticky top-0 z-30 border-b border-border/80 bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-teal-600/25">
              <FileText className="h-5 w-5" strokeWidth={2} />
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight text-foreground">
                Alerta Doc
              </h1>
              <p className="text-xs text-muted">Painel de documentos</p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />

            <div className="relative" ref={panelRef}>
              <button
                type="button"
                onClick={onToggleNotifications}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl text-muted transition hover:bg-surface hover:text-foreground"
                aria-label="Notificações"
              >
                <Bell className="h-5 w-5" strokeWidth={2} />
                {unreadTotal > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-card">
                    {unreadTotal > 9 ? "9+" : unreadTotal}
                  </span>
                )}
              </button>

              {panelOpen && (
                <div className="absolute right-0 z-40 mt-2 w-[min(100vw-2rem,22rem)] overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-slate-200/60 dark:shadow-black/40">
                  <div className="flex items-center justify-between border-b border-border bg-surface/80 px-4 py-3">
                    <p className="text-sm font-semibold text-foreground">Notificações</p>
                    {unreadTotal > 0 && (
                      <span className="rounded-full bg-primary-muted px-2 py-0.5 text-xs font-medium text-teal-800 dark:text-teal-200">
                        {unreadTotal} não {unreadTotal === 1 ? "lida" : "lidas"}
                      </span>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {loadingNotifications ? (
                      <div className="flex justify-center py-10">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                      </div>
                    ) : notifications.length === 0 ? (
                      <div className="px-4 py-10 text-center">
                        <Bell className="mx-auto mb-2 h-8 w-8 text-muted/50" />
                        <p className="text-sm text-muted">Nenhuma notificação pendente</p>
                      </div>
                    ) : (
                      <ul className="divide-y divide-border">
                        {notifications.map((n) => (
                          <li key={n.id} className="px-4 py-3 transition hover:bg-surface/80">
                            <p className="text-sm leading-relaxed text-foreground/90">{n.msg}</p>
                            <p className="mt-1.5 flex items-center gap-1 text-xs text-muted">
                              <Calendar className="h-3 w-3" />
                              {formatDateTime(n.createdAt)}
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="hidden h-8 w-px bg-border sm:block" />

            <div className="hidden items-center gap-2 rounded-xl bg-surface px-3 py-1.5 sm:flex">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-muted text-primary">
                <User className="h-3.5 w-3.5" />
              </div>
              <div className="text-left">
                <p className="max-w-[140px] truncate text-xs font-medium text-foreground">
                  {displayName}
                </p>
                <p className="max-w-[140px] truncate text-[10px] text-muted">{user.email}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-muted transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Meus documentos
            </h2>
            <p className="mt-1 text-sm text-muted">
              {loadingDocs
                ? "Carregando…"
                : `${documents.length} ${documents.length === 1 ? "documento" : "documentos"} cadastrados`}
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleForm}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              showForm
                ? "border border-border bg-card text-foreground hover:bg-surface"
                : "bg-primary text-white shadow-md shadow-teal-600/25 hover:bg-primary-hover"
            }`}
          >
            {showForm ? (
              <>
                <X className="h-4 w-4" />
                Cancelar
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Novo documento
              </>
            )}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={onCreate}
            className="mb-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
          >
            <div className="border-b border-border bg-gradient-to-r from-teal-50/80 to-cyan-50/50 px-5 py-4 dark:from-teal-950/40 dark:to-cyan-950/30">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Upload className="h-4 w-4 text-primary" />
                Cadastrar novo documento
              </h3>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <Field label="Título" className="sm:col-span-2">
                <input
                  required
                  value={title}
                  onChange={(e) => onTitleChange(e.target.value)}
                  placeholder="Ex.: CNH, Contrato de aluguel"
                  className={inputClass}
                />
              </Field>
              <Field label="Descrição" className="sm:col-span-2">
                <input
                  value={description}
                  onChange={(e) => onDescriptionChange(e.target.value)}
                  placeholder="Opcional"
                  className={inputClass}
                />
              </Field>
              <Field label="Data de validade">
                <input
                  type="date"
                  value={expiresAt}
                  onChange={(e) => onExpiresAtChange(e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Arquivo">
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-surface/50 px-4 py-6 transition hover:border-primary/40 hover:bg-primary-muted/30">
                  <Upload className="mb-2 h-6 w-6 text-muted" />
                  <span className="text-center text-xs text-muted">
                    {file ? file.name : "PDF, DOC ou imagem (máx. 10MB)"}
                  </span>
                  <input
                    type="file"
                    required
                    accept=".pdf,.doc,.docx,image/*"
                    className="sr-only"
                    onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
                  />
                </label>
              </Field>
            </div>
            <div className="flex justify-end border-t border-border bg-surface/50 px-5 py-4">
              <button
                type="submit"
                disabled={creating}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-hover disabled:opacity-60"
              >
                {creating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Salvando…
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4" />
                    Salvar documento
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {loadingDocs ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : documents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface">
              <FolderOpen className="h-7 w-7 text-muted" />
            </div>
            <p className="font-medium text-foreground">Nenhum documento ainda</p>
            <p className="mt-1 text-sm text-muted">
              Clique em &quot;Novo documento&quot; para começar.
            </p>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {documents.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} onDelete={onDelete} />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

function DocumentCard({
  doc,
  onDelete,
}: {
  doc: Document;
  onDelete: (id: string) => void;
}) {
  const href = documentFileUrl(doc.fileUrl);
  const isExpiringSoon =
    doc.expiresAt &&
    new Date(`${doc.expiresAt}T12:00:00`) <=
      new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  return (
    <li className="group flex flex-col rounded-2xl border border-border bg-card p-4 shadow-sm transition hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 dark:hover:shadow-primary/10">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-muted text-primary">
          <FileText className="h-5 w-5" strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate font-semibold text-foreground">{doc.title}</h3>
            <span
              className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1 ${statusBadgeClass(doc.status)}`}
            >
              {statusLabel(doc.status)}
            </span>
          </div>
          {doc.description && (
            <p className="mt-1 line-clamp-2 text-sm text-muted">{doc.description}</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted">
        <span
          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 ${
            isExpiringSoon
              ? "bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
              : "bg-surface text-muted"
          }`}
        >
          <Calendar className="h-3.5 w-3.5" />
          Validade: {formatDate(doc.expiresAt)}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-hover"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Abrir arquivo
          </a>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={() => onDelete(doc.id)}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-muted opacity-0 transition group-hover:opacity-100 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400 sm:opacity-100"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Excluir
        </button>
      </div>
    </li>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className="mb-1.5 block font-medium text-foreground/80">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-surface/50 px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:bg-card focus:ring-2 focus:ring-primary/20";
