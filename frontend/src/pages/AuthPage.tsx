import { ShieldRounded, WifiRounded } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useState } from "react";

interface AuthPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (name: string, email: string, password: string) => Promise<void>;
}

export function AuthPage({ onLogin, onRegister }: AuthPageProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("Ava Martinez");
  const [email, setEmail] = useState("admin@guardian.local");
  const [password, setPassword] = useState("SecurePass123!");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      if (mode === "login") {
        await onLogin(email, password);
      } else {
        await onRegister(name, email, password);
      }
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        p: 3,
        background:
          "radial-gradient(circle at top left, rgba(26,115,232,0.18), transparent 28%), radial-gradient(circle at bottom right, rgba(52,168,83,0.16), transparent 22%)"
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 1180,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1.1fr 0.9fr" },
          gap: 3,
          alignItems: "stretch"
        }}
      >
        <Card
          sx={{
            background: "linear-gradient(155deg, rgba(26,115,232,0.96), rgba(17,24,39,0.92))",
            color: "#F8FAFC"
          }}
        >
          <CardContent sx={{ p: { xs: 3.5, md: 5 }, height: "100%" }}>
            <Stack spacing={3} justifyContent="space-between" height="100%">
              <Box>
                <Stack direction="row" spacing={1.5} alignItems="center" mb={3}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 4,
                      display: "grid",
                      placeItems: "center",
                      bgcolor: alpha("#FFFFFF", 0.14)
                    }}
                  >
                    <WifiRounded />
                  </Box>
                  <Typography variant="h4">Guardian Wi-Fi Security</Typography>
                </Stack>
                <Typography variant="h5" mb={1.5}>
                  Enterprise-grade motion and occupancy intelligence from ordinary Wi-Fi.
                </Typography>
                <Typography sx={{ opacity: 0.84 }}>
                  Monitor building activity, detect anomalies, trigger alerts, and pair AI predictions with live operational context.
                </Typography>
              </Box>

              <Stack spacing={1.5}>
                {[
                  "Realtime room intelligence and floor maps",
                  "AI-backed anomaly, occupancy, and fall-risk workflows",
                  "Camera, reports, alerts, and multi-user operations"
                ].map((item) => (
                  <Stack key={item} direction="row" spacing={1.5} alignItems="center">
                    <ShieldRounded fontSize="small" />
                    <Typography>{item}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography variant="h4" mb={1}>
              Secure access
            </Typography>
            <Typography color="text.secondary" variant="body2" mb={3}>
              Use the seeded demo credentials or create a new local demo user.
            </Typography>

            <Tabs value={mode} onChange={(_, value) => setMode(value)} sx={{ mb: 3 }}>
              <Tab label="Sign in" value="login" />
              <Tab label="Register" value="register" />
            </Tabs>

            {error ? (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 4 }}>
                {error}
              </Alert>
            ) : null}

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2}>
                {mode === "register" ? (
                  <TextField label="Full name" value={name} onChange={(event) => setName(event.target.value)} required />
                ) : null}
                <TextField label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
                <TextField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <Button disabled={submitting} size="large" type="submit" variant="contained">
                  {submitting ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
                </Button>
                <Button
                  disabled={submitting}
                  size="large"
                  type="button"
                  variant="outlined"
                  onClick={async () => {
                    setSubmitting(true);
                    setError(null);
                    try {
                      await onLogin("admin@guardian.local", "SecurePass123!");
                    } catch (err) {
                      setError(err instanceof Error ? err.message : "Demo login failed.");
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  One-Click Demo Admin Login
                </Button>
                <Typography color="text.secondary" variant="body2">
                  Demo login: admin@guardian.local / SecurePass123!
                </Typography>
              </Stack>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
