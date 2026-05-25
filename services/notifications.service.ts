import { NOTIFICATION_API_URL } from "@/lib/config";
import { request } from "@/lib/api/http";
import type { Notification } from "@/lib/types";

export const notificationsService = {
  listUnread(token: string) {
    return request<{
      notifications: Notification[];
      unreadTotal: number;
    }>(NOTIFICATION_API_URL, "/api/notifications/unread", {
      method: "GET",
      token,
    });
  },
};
