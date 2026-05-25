import { API_URL } from "@/lib/config";
import { request } from "@/lib/api/http";
import type { Document } from "@/lib/types";

export type CreateDocumentInput = {
  title: string;
  description?: string;
  expiresAt?: string;
  file: File;
};

export const documentsService = {
  list(token: string) {
    return request<{ documents: Document[] }>(API_URL, "/api/documents", {
      method: "GET",
      token,
    });
  },

  create(token: string, input: CreateDocumentInput) {
    const form = new FormData();
    form.append("title", input.title);
    if (input.description) form.append("description", input.description);
    if (input.expiresAt) form.append("expiresAt", input.expiresAt);
    form.append("file", input.file);

    return request<{ document: Document }>(API_URL, "/api/documents", {
      method: "POST",
      token,
      body: form,
    });
  },

  remove(token: string, id: string) {
    return request<void>(API_URL, `/api/documents/${id}`, {
      method: "DELETE",
      token,
    });
  },
};
