"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { DashboardView } from "@/components/dashboard-view";
import { Spinner } from "@/components/ui/spinner";
import {
  clearAuth,
  getAccessToken,
  getRefreshToken,
  getStoredUser,
  saveAuth,
} from "@/lib/auth-storage";
import { getErrorMessage } from "@/lib/get-error-message";
import type { AuthUser, Document, Notification } from "@/lib/types";
import { authService } from "@/services/auth.service";
import { documentsService } from "@/services/documents.service";
import { notificationsService } from "@/services/notifications.service";

export function DashboardPage() {
  const router = useRouter();
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [creating, setCreating] = useState(false);

  const [panelOpen, setPanelOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadTotal, setUnreadTotal] = useState(0);
  const [loadingNotifications, setLoadingNotifications] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const token = getAccessToken();

  const loadDocuments = useCallback(async (accessToken: string) => {
    setLoadingDocs(true);
    try {
      const { documents: list } = await documentsService.list(accessToken);
      setDocuments(list);
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível carregar os documentos"));
    } finally {
      setLoadingDocs(false);
    }
  }, []);

  const loadUnread = useCallback(async (accessToken: string) => {
    try {
      const data = await notificationsService.listUnread(accessToken);
      setNotifications(data.notifications);
      setUnreadTotal(data.unreadTotal);
    } catch {
      setUnreadTotal(0);
    }
  }, []);

  const restoreSession = useCallback(async () => {
    const accessToken = getAccessToken();
    if (!accessToken) {
      router.replace("/login");
      return;
    }

    setUser(getStoredUser());

    try {
      const { user: me } = await authService.me(accessToken);
      setUser(me);
      await Promise.all([loadDocuments(accessToken), loadUnread(accessToken)]);
    } catch {
      const refreshToken = getRefreshToken();
      if (refreshToken) {
        try {
          const result = await authService.refresh(refreshToken);
          saveAuth(result);
          setUser(result.user);
          await Promise.all([
            loadDocuments(result.tokens.accessToken),
            loadUnread(result.tokens.accessToken),
          ]);
          setInitializing(false);
          return;
        } catch {
          // segue para logout
        }
      }
      clearAuth();
      toast.error("Sessão expirada. Faça login novamente.");
      router.replace("/login");
    } finally {
      setInitializing(false);
    }
  }, [loadDocuments, loadUnread, router]);

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);

  useEffect(() => {
    if (!panelOpen) return;

    function onClickOutside(event: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setPanelOpen(false);
      }
    }

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [panelOpen]);

  async function handleLogout() {
    const accessToken = getAccessToken();
    const refreshToken = getRefreshToken();
    try {
      if (accessToken && refreshToken) {
        await authService.logout(accessToken, refreshToken);
      }
    } catch {
      // limpa sessão local mesmo se a API falhar
    }
    clearAuth();
    setPanelOpen(false);
    toast.success("Você saiu da conta");
    router.push("/login");
  }

  async function handleCreate(event: React.FormEvent) {
    event.preventDefault();
    if (!token || !file) {
      toast.error("Selecione um arquivo");
      return;
    }

    setCreating(true);
    try {
      const { document } = await documentsService.create(token, {
        title,
        description: description || undefined,
        expiresAt: expiresAt || undefined,
        file,
      });
      setDocuments((prev) => [document, ...prev]);
      setTitle("");
      setDescription("");
      setExpiresAt("");
      setFile(null);
      setShowForm(false);
      toast.success("Documento criado");
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível criar o documento"));
    } finally {
      setCreating(false);
    }
  }

  async function handleDelete(id: string) {
    if (!token) return;
    if (!confirm("Excluir este documento?")) return;

    try {
      await documentsService.remove(token, id);
      setDocuments((prev) => prev.filter((doc) => doc.id !== id));
      toast.success("Documento excluído");
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível excluir"));
    }
  }

  function toggleNotifications() {
    const next = !panelOpen;
    setPanelOpen(next);
    if (!next || !token) return;

    setLoadingNotifications(true);
    void notificationsService
      .listUnread(token)
      .then((data) => {
        setNotifications(data.notifications);
        setUnreadTotal(data.unreadTotal);
      })
      .catch((error) => {
        toast.error(getErrorMessage(error, "Não foi possível carregar notificações"));
      })
      .finally(() => setLoadingNotifications(false));
  }

  if (initializing || !user) {
    return <Spinner label="Carregando painel…" />;
  }

  return (
    <DashboardView
      user={user}
      documents={documents}
      loadingDocs={loadingDocs}
      showForm={showForm}
      title={title}
      description={description}
      expiresAt={expiresAt}
      file={file}
      creating={creating}
      panelOpen={panelOpen}
      notifications={notifications}
      unreadTotal={unreadTotal}
      loadingNotifications={loadingNotifications}
      panelRef={panelRef}
      onToggleForm={() => setShowForm((v) => !v)}
      onTitleChange={setTitle}
      onDescriptionChange={setDescription}
      onExpiresAtChange={setExpiresAt}
      onFileChange={setFile}
      onCreate={(e) => void handleCreate(e)}
      onDelete={(id) => void handleDelete(id)}
      onToggleNotifications={toggleNotifications}
      onLogout={() => void handleLogout()}
    />
  );
}
