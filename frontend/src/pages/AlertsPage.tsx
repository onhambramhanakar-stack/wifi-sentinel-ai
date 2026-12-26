import { Box, Chip, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface AlertsPageProps {
  snapshot: DashboardSnapshot;
}

export function AlertsPage({ snapshot }: AlertsPageProps) {
  return (
    <Stack spacing={3}>
      <SectionCard
        title="Alert Center"
        subtitle="Severity-ranked issues from motion, anomaly, device health, and policy engines"
        action={<Chip color="error" label={`${snapshot.stats.activeAlerts} active alerts`} />}
      >
        <Typography color="text.secondary" variant="body2">
          Future Telegram and email notifications can be wired directly to the same backend alert objects shown here.
        </Typography>
      </SectionCard>

      <SectionCard title="Open Incidents" subtitle="Most recent alerts in the unified incident queue">
        <Stack spacing={1.75}>
          {snapshot.alerts.map((alert) => (
            <Box
              key={alert.id}
              sx={{
                p: 2.25,
                borderRadius: 4,
                border: `1px solid ${
                  alert.severity === "critical"
                    ? alpha("#EA4335", 0.28)
                    : alert.severity === "warning"
                      ? alpha("#FBBC05", 0.28)
                      : alpha("#1A73E8", 0.22)
                }`,
                bgcolor:
                  alert.severity === "critical"
                    ? alpha("#EA4335", 0.06)
                    : alert.severity === "warning"
                      ? alpha("#FBBC05", 0.08)
                      : alpha("#1A73E8", 0.06)
              }}
            >
              <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" spacing={1.5}>
                <Box>
                  <Typography variant="h6">{alert.title}</Typography>
                  <Typography color="text.secondary" variant="body2" mt={0.5}>
                    {alert.roomName} • {alert.timestamp}
                  </Typography>
                  <Typography variant="body2" mt={1}>
                    {alert.description}
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1}>
                  <Chip
                    color={
                      alert.severity === "critical" ? "error" : alert.severity === "warning" ? "warning" : "info"
                    }
                    label={alert.severity}
                    size="small"
                  />
                  <Chip label={alert.status} size="small" />
                </Stack>
              </Stack>
            </Box>
          ))}
        </Stack>
      </SectionCard>
    </Stack>
  );
}

