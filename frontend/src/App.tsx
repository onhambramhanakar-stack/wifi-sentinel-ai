import { Alert, Box, CircularProgress, Snackbar } from "@mui/material";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { useSystemData } from "./hooks/useSystemData";
import { register as registerRequest, login as loginRequest } from "./services/api";
import { getAppTheme } from "./theme";
import type { AuthResponse } from "./types";
import { AppShell } from "./components/layout/AppShell";
import { AlertsPage } from "./pages/AlertsPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { AuthPage } from "./pages/AuthPage";
import { BuildingMapPage } from "./pages/BuildingMapPage";
import { CamerasPage } from "./pages/CamerasPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DevicesPage } from "./pages/DevicesPage";
import { LiveMonitoringPage } from "./pages/LiveMonitoringPage";
import { MotionDetectionPage } from "./pages/MotionDetectionPage";
import { OccupancyPage } from "./pages/OccupancyPage";
import { PredictionsPage } from "./pages/PredictionsPage";
import { ReportsPage } from "./pages/ReportsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { UsersPage } from "./pages/UsersPage";

interface AppProps {
  initialMode: "light" | "dark";
}

const SESSION_KEY = "wifi-session";

export default function App({ initialMode }: AppProps) {
  const [mode, setMode] = useState<"light" | "dark">(initialMode);
  const [session, setSession] = useState<AuthResponse | null>(() => {
    const storedSession = window.localStorage.getItem(SESSION_KEY);
    return storedSession ? (JSON.parse(storedSession) as AuthResponse) : null;
  });
  const [toast, setToast] = useState<string | null>(null);
  const { snapshot, loading, error } = useSystemData(session?.token ?? null);

  useEffect(() => {
    window.localStorage.setItem("wifi-theme", mode);
  }, [mode]);

  useEffect(() => {
    if (error) {
      setToast(error);
    }
  }, [error]);

  const theme = getAppTheme(mode);

  async function handleLogin(email: string, password: string) {
    const nextSession = await loginRequest(email, password);
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    setSession(nextSession);
    setToast("Signed in successfully.");
  }

  async function handleRegister(name: string, email: string, password: string) {
    const nextSession = await registerRequest(name, email, password);
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    setSession(nextSession);
    setToast("Account created. You are now signed in.");
  }

  function handleLogout() {
    window.localStorage.removeItem(SESSION_KEY);
    setSession(null);
    setToast("Signed out.");
  }

  function toggleTheme() {
    setMode((currentMode) => (currentMode === "light" ? "dark" : "light"));
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route
          path="/login"
          element={
            session ? (
              <Navigate replace to="/" />
            ) : (
              <AuthPage onLogin={handleLogin} onRegister={handleRegister} />
            )
          }
        />
        <Route
          path="/"
          element={
            session ? (
              <AppShell
                loading={loading}
                mode={mode}
                onLogout={handleLogout}
                onToggleTheme={toggleTheme}
                systemHealth={snapshot.systemHealth}
              />
            ) : (
              <Navigate replace to="/login" />
            )
          }
        >
          <Route index element={<DashboardPage snapshot={snapshot} />} />
          <Route path="live-monitoring" element={<LiveMonitoringPage snapshot={snapshot} />} />
          <Route path="building-map" element={<BuildingMapPage snapshot={snapshot} />} />
          <Route path="motion-detection" element={<MotionDetectionPage snapshot={snapshot} />} />
          <Route path="occupancy" element={<OccupancyPage snapshot={snapshot} />} />
          <Route path="alerts" element={<AlertsPage snapshot={snapshot} />} />
          <Route path="cameras" element={<CamerasPage snapshot={snapshot} />} />
          <Route path="analytics" element={<AnalyticsPage snapshot={snapshot} />} />
          <Route path="predictions" element={<PredictionsPage snapshot={snapshot} />} />
          <Route path="reports" element={<ReportsPage snapshot={snapshot} />} />
          <Route path="users" element={<UsersPage snapshot={snapshot} />} />
          <Route path="devices" element={<DevicesPage snapshot={snapshot} />} />
          <Route path="settings" element={<SettingsPage snapshot={snapshot} onToggleTheme={toggleTheme} />} />
        </Route>
        <Route path="*" element={<Navigate replace to={session ? "/" : "/login"} />} />
      </Routes>

      {loading && session ? (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            display: "grid",
            placeItems: "center",
            pointerEvents: "none"
          }}
        >
          <CircularProgress />
        </Box>
      ) : null}

      <Snackbar
        autoHideDuration={4000}
        onClose={() => setToast(null)}
        open={Boolean(toast)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert onClose={() => setToast(null)} severity="info" variant="filled">
          {toast}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}
