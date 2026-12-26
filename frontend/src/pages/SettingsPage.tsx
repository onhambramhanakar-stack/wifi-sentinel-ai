import { useState } from "react";
import { Box, Button, Chip, FormControlLabel, Slider, Stack, Switch, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface SettingsPageProps {
  snapshot: DashboardSnapshot;
  onToggleTheme: () => void;
}

export function SettingsPage({ snapshot, onToggleTheme }: SettingsPageProps) {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [telegramAlerts, setTelegramAlerts] = useState(false);
  const [voiceAssistant, setVoiceAssistant] = useState(false);
  const [sensitivity, setSensitivity] = useState(72);

  return (
    <Stack spacing={3}>
      <SectionCard
        title="Settings"
        subtitle="Platform-level preferences for alerting, model sensitivity, and operator experience"
        action={<Chip color="primary" label="Config center" />}
      >
        <Typography color="text.secondary" variant="body2">
          These controls are UI-first right now, but they map directly to the backend settings entities and future persistence layer.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "1fr 1fr" },
          gap: 2
        }}
      >
        <SectionCard title="Notifications" subtitle="Prepare future multi-channel operator alerts">
          <Stack spacing={1.5}>
            <FormControlLabel control={<Switch checked={emailAlerts} onChange={(_, checked) => setEmailAlerts(checked)} />} label="Email alerts" />
            <FormControlLabel control={<Switch checked={telegramAlerts} onChange={(_, checked) => setTelegramAlerts(checked)} />} label="Telegram alerts" />
            <FormControlLabel control={<Switch checked={voiceAssistant} onChange={(_, checked) => setVoiceAssistant(checked)} />} label="Voice assistant hooks" />
          </Stack>
        </SectionCard>

        <SectionCard title="Inference Controls" subtitle="Tune anomaly thresholds and operator experience">
          <Typography gutterBottom variant="body2">
            Motion sensitivity threshold
          </Typography>
          <Slider value={sensitivity} onChange={(_, value) => setSensitivity(value as number)} />
          <Typography color="text.secondary" variant="body2" mb={2}>
            Current threshold {sensitivity} / 100
          </Typography>
          <Button onClick={onToggleTheme} variant="outlined">
            Toggle application theme
          </Button>
        </SectionCard>
      </Box>

      <SectionCard title="Runtime Snapshot" subtitle="Current backend and network configuration signals">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: 2
          }}
        >
          {[
            `API ${snapshot.systemHealth.api}`,
            `Signal Engine ${snapshot.systemHealth.signalEngine}`,
            `AI ${snapshot.systemHealth.ai}`
          ].map((item) => (
            <Box
              key={item}
              sx={{
                p: 2,
                borderRadius: 4,
                bgcolor: alpha("#1A73E8", 0.06),
                border: `1px solid ${alpha("#1A73E8", 0.12)}`
              }}
            >
              <Typography variant="subtitle1">{item}</Typography>
            </Box>
          ))}
        </Box>
      </SectionCard>
    </Stack>
  );
}
