import { CircleRounded, MemoryRounded, RouterRounded, TimelineRounded } from "@mui/icons-material";
import {
  Box,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface LiveMonitoringPageProps {
  snapshot: DashboardSnapshot;
}

const statusColor = (status: string) =>
  status === "alert" ? "error" : status === "monitoring" ? "warning" : "success";

export function LiveMonitoringPage({ snapshot }: LiveMonitoringPageProps) {
  return (
    <Stack spacing={3}>
      <SectionCard
        title="Live Monitoring"
        subtitle="Realtime room telemetry, sensor windows, and device heartbeat information"
        action={<Chip color="success" label={`Devices online ${snapshot.systemHealth.devicesOnline}`} />}
      >
        <Typography color="text.secondary" variant="body2">
          This view mirrors the live websocket stream, with development-safe simulation updates when an external Wi-Fi signal feed is offline.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "1.3fr 1fr" },
          gap: 2
        }}
      >
        <SectionCard title="Room Pulse" subtitle="Current inferred motion state per zone">
          <Stack spacing={1.5}>
            {snapshot.rooms.map((room) => (
              <Box
                key={room.id}
                sx={{
                  p: 2.25,
                  borderRadius: 4,
                  border: `1px solid ${alpha("#0F172A", 0.08)}`,
                  bgcolor: alpha("#FFFFFF", 0.72)
                }}
              >
                <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={1}>
                  <Box>
                    <Typography variant="subtitle1">{room.name}</Typography>
                    <Typography color="text.secondary" variant="body2">
                      {room.floor} • {room.lastEvent}
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Chip color={statusColor(room.status)} label={room.status} size="small" />
                    <Chip label={`Signal ${room.signalStrength}%`} size="small" />
                  </Stack>
                </Stack>
              </Box>
            ))}
          </Stack>
        </SectionCard>

        <SectionCard title="Event Stream" subtitle="Latest classified movement feed">
          <List disablePadding>
            {snapshot.motionTimeline.map((event, index) => (
              <Box key={event.id}>
                <ListItem disableGutters sx={{ py: 1.5, alignItems: "flex-start" }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <CircleRounded color={event.intensity > 70 ? "error" : "primary"} fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary={`${event.roomName} • ${event.activity}`}
                    secondary={`${event.timestamp} • ${event.source} • ${Math.round(event.confidence * 100)}% confidence`}
                  />
                </ListItem>
                {index < snapshot.motionTimeline.length - 1 ? <Divider /> : null}
              </Box>
            ))}
          </List>
        </SectionCard>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
          gap: 2
        }}
      >
        <SectionCard title="Sensor Telemetry" subtitle="Latest rolling window features from monitored zones">
          <Stack spacing={1.5}>
            {snapshot.sensors.map((sensor) => (
              <Box
                key={sensor.id}
                sx={{
                  p: 2,
                  borderRadius: 4,
                  bgcolor: alpha("#1A73E8", 0.05),
                  border: `1px solid ${alpha("#1A73E8", 0.10)}`
                }}
              >
                <Stack direction="row" justifyContent="space-between" spacing={2}>
                  <Box>
                    <Typography variant="subtitle1">{sensor.name}</Typography>
                    <Typography color="text.secondary" variant="body2">
                      {sensor.roomName} • {sensor.metric}
                    </Typography>
                  </Box>
                  <Chip label={`${sensor.value} ${sensor.unit}`} color="primary" size="small" />
                </Stack>
              </Box>
            ))}
          </Stack>
        </SectionCard>

        <SectionCard title="Network Edge Health" subtitle="Device and gateway heartbeat status">
          <List disablePadding>
            {snapshot.devices.map((device, index) => (
              <Box key={device.id}>
                <ListItem disableGutters sx={{ py: 1.5 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    {device.type === "Gateway" ? <RouterRounded color="primary" /> : <MemoryRounded color="primary" />}
                  </ListItemIcon>
                  <ListItemText
                    primary={device.name}
                    secondary={`${device.roomName} • ${device.type} • ${device.lastSeen}`}
                  />
                  <Chip
                    color={device.status === "online" ? "success" : device.status === "warning" ? "warning" : "error"}
                    label={device.status}
                    size="small"
                  />
                </ListItem>
                {index < snapshot.devices.length - 1 ? <Divider /> : null}
              </Box>
            ))}
          </List>
        </SectionCard>
      </Box>
    </Stack>
  );
}
