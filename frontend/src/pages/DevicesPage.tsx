import { Box, Chip, LinearProgress, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface DevicesPageProps {
  snapshot: DashboardSnapshot;
}

export function DevicesPage({ snapshot }: DevicesPageProps) {
  return (
    <Stack spacing={3}>
      <SectionCard
        title="Devices"
        subtitle="Wi-Fi signal nodes and gateways with live health indicators"
        action={<Chip color="success" label={`${snapshot.systemHealth.devicesOnline} online`} />}
      >
        <Typography color="text.secondary" variant="body2">
          The device manager is shaped for node assignment, health tracking, and room-level signal coverage workflows.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))", xl: "repeat(3, minmax(0, 1fr))" },
          gap: 2
        }}
      >
        {snapshot.devices.map((device) => (
          <SectionCard
            key={device.id}
            title={device.name}
            subtitle={`${device.type} • ${device.roomName}`}
            action={
              <Chip
                color={device.status === "online" ? "success" : device.status === "warning" ? "warning" : "error"}
                label={device.status}
              />
            }
          >
            <Stack spacing={1.5}>
              <Typography color="text.secondary" variant="body2">
                {device.type} • Last seen {device.lastSeen}
              </Typography>
              <Box>
                <Stack direction="row" justifyContent="space-between" mb={0.5}>
                  <Typography variant="body2">Battery</Typography>
                  <Typography variant="body2">{device.battery}%</Typography>
                </Stack>
                <LinearProgress value={device.battery} variant="determinate" color="success" sx={{ height: 8, borderRadius: 999 }} />
              </Box>
              <Box>
                <Stack direction="row" justifyContent="space-between" mb={0.5}>
                  <Typography variant="body2">Signal</Typography>
                  <Typography variant="body2">{device.signalStrength}%</Typography>
                </Stack>
                <LinearProgress
                  value={device.signalStrength}
                  variant="determinate"
                  color={device.signalStrength > 75 ? "primary" : "warning"}
                  sx={{ height: 8, borderRadius: 999 }}
                />
              </Box>
            </Stack>
          </SectionCard>
        ))}
      </Box>
    </Stack>
  );
}
