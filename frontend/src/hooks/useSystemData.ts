import { startTransition, useEffect, useState } from "react";
import type { Socket } from "socket.io-client";
import { evolveSnapshot, mockDashboardSnapshot } from "../data/mockData";
import { connectRealtime, fetchDashboard } from "../services/api";
import type { DashboardSnapshot } from "../types";

export function useSystemData(token: string | null) {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(mockDashboardSnapshot);
  const [loading, setLoading] = useState<boolean>(Boolean(token));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let socket: Socket | null = null;

    async function loadInitialData() {
      if (!token) {
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const payload = await fetchDashboard(token);

        if (!cancelled) {
          startTransition(() => {
            setSnapshot(payload);
          });
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : "Unable to load dashboard data.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadInitialData();

    if (token) {
      socket = connectRealtime({
        token,
        onSnapshot: (nextSnapshot) => {
          startTransition(() => {
            setSnapshot(nextSnapshot);
          });
        },
        onAlert: (alert) => {
          startTransition(() => {
            setSnapshot((previous) => ({
              ...previous,
              alerts: [alert, ...previous.alerts].slice(0, 6)
            }));
          });
        }
      });
    }

    const intervalId = window.setInterval(() => {
      startTransition(() => {
        setSnapshot((previous) => evolveSnapshot(previous));
      });
    }, 6000);

    return () => {
      cancelled = true;
      socket?.disconnect();
      window.clearInterval(intervalId);
    };
  }, [token]);

  return {
    snapshot,
    loading,
    error
  };
}

