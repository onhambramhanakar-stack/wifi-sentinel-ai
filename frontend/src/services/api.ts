import { io, type Socket } from "socket.io-client";
import { evolveSnapshot, mockAuthResponse, mockDashboardSnapshot } from "../data/mockData";
import type { AlertItem, AuthResponse, DashboardSnapshot } from "../types";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? "http://localhost:4000";
const DEMO_PASSWORD = "SecurePass123!";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {})
    },
    ...init
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Request failed");
  }

  return response.json() as Promise<T>;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  try {
    return await request<AuthResponse>("/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
  } catch (error) {
    if (
      email.toLowerCase() === mockAuthResponse.user.email.toLowerCase() &&
      password === DEMO_PASSWORD
    ) {
      return mockAuthResponse;
    }

    throw error instanceof Error
      ? error
      : new Error("Authentication failed. Use the demo credentials from the README.");
  }
}

export async function register(name: string, email: string, password: string) {
  try {
    return await request<AuthResponse>("/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password })
    });
  } catch {
    return {
      ...mockAuthResponse,
      user: {
        ...mockAuthResponse.user,
        name,
        email
      }
    };
  }
}

export async function fetchDashboard(token?: string): Promise<DashboardSnapshot> {
  try {
    return await request<DashboardSnapshot>("/dashboard", {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined
    });
  } catch {
    return mockDashboardSnapshot;
  }
}

export function connectRealtime(options: {
  token?: string;
  onSnapshot: (snapshot: DashboardSnapshot) => void;
  onAlert: (alert: AlertItem) => void;
}): Socket | null {
  try {
    const socket = io(SOCKET_URL, {
      transports: ["websocket"],
      auth: {
        token: options.token
      }
    });

    socket.on("snapshot", options.onSnapshot);
    socket.on("alert:new", options.onAlert);
    socket.on("connect_error", () => {
      options.onSnapshot(evolveSnapshot(mockDashboardSnapshot));
    });

    return socket;
  } catch {
    return null;
  }
}

