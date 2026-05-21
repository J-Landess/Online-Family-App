import { useEffect } from "react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { useAppStore } from "@/store/appStore";

/** When Supabase is configured, merge Realtime notification rows into the local store. */
export function RealtimeBridge() {
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const sb = getSupabaseClient();
    const channel = sb
      .channel("fd-notifications")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notifications" },
        (payload) => {
          const row = payload.new as {
            id: string;
            kind: string;
            title: string;
            body: string;
            created_at: string;
            read?: boolean;
          };
          useAppStore.setState((state) => ({
            notifications: [
              {
                id: row.id,
                kind: row.kind as never,
                title: row.title,
                body: row.body,
                createdAt: row.created_at,
                read: row.read ?? false,
              },
              ...state.notifications.filter((n) => n.id !== row.id),
            ],
          }));
        },
      )
      .subscribe();

    return () => {
      void sb.removeChannel(channel);
    };
  }, []);

  return null;
}
