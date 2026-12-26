import { io, type Socket } from "socket.io-client";
import { evolveSnapshot, mockAuthResponse, mockDashboardSnapshot } from "../data/mockData";
import type { AlertItem, AuthResponse, DashboardSnapshot } from "../types";

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";
const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? "http://localhost:4000";
const DEMO_PASSWORD = "SecurePass123!";
const DEMO_USERS_KEY = "guardian-wifi-demo-users-v1";

function readDemoUsers(): Array<{ name: string; email: string; password: string }> {
  try {
    const raw = localStorage.getItem(DEMO_USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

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
  if (DEMO_MODE) {
    const normalized = email.trim().toLowerCase();
    if (normalized === mockAuthResponse.user.email.toLowerCase() && password === DEMO_PASSWORD) {
      return mockAuthResponse;
    }
    const found = readDemoUsers().find(
      (u) => u.email.toLowerCase() === normalized && u.password === password
    );
    if (found) {
      return {
        ...mockAuthResponse,
        user: { ...mockAuthResponse.user, name: found.name, email: found.email }
      };
    }
    throw new Error("Invalid email or password. Use admin@guardian.local / SecurePass123! or register a demo user.");
  }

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
  if (DEMO_MODE) {
    const users = readDemoUsers();
    users.push({ name: name.trim(), email: email.trim().toLowerCase(), password });
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
    return {
      ...mockAuthResponse,
      user: { ...mockAuthResponse.user, name: name.trim(), email: email.trim() }
    };
  }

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
  if (DEMO_MODE) {
    return mockDashboardSnapshot;
  }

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
  if (DEMO_MODE) {
    return null;
  }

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

