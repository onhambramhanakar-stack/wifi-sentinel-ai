import {
  AutoGraphRounded,
  DevicesRounded,
  NotificationsActiveRounded,
  PeopleRounded,
  PsychologyAltRounded,
  WifiRounded
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Chip,
  Divider,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { SectionCard } from "../components/widgets/SectionCard";
import { StatCard } from "../components/widgets/StatCard";
import type { DashboardSnapshot, RoomSnapshot } from "../types";

interface DashboardPageProps {
  snapshot: DashboardSnapshot;
}

const heatColor = (room: RoomSnapshot) => {
  if (room.status === "alert") {
    return "linear-gradient(135deg, rgba(234,67,53,0.22), rgba(255,255,255,0.92))";
  }

  if (room.status === "monitoring") {
    return "linear-gradient(135deg, rgba(251,188,5,0.24), rgba(255,255,255,0.92))";
  }

  return "linear-gradient(135deg, rgba(52,168,83,0.20), rgba(255,255,255,0.92))";
};

export function DashboardPage({ snapshot }: DashboardPageProps) {
  const stats = [
    {
      title: "Monitored Rooms",
      value: snapshot.stats.monitoredRooms,
      caption: `${snapshot.rooms.filter((room) => room.status === "alert").length} rooms need attention`,
      tone: "primary" as const,
      icon: <WifiRounded />
    },
    {
      title: "Active Alerts",
      value: snapshot.stats.activeAlerts,
      caption: "Open or under investigation across the building",
      tone: "danger" as const,
      icon: <NotificationsActiveRounded />
    },
    {
      title: "Live Occupancy",
      value: snapshot.stats.occupancy,
      caption: "Combined occupancy count inferred from signal patterns",
      tone: "success" as const,
      icon: <PeopleRounded />
    },
    {
      title: "AI Confidence",
      value: `${snapshot.stats.aiConfidence}%`,
      caption: "Average prediction confidence across active models",
      tone: "warning" as const,
      icon: <PsychologyAltRounded />
    }
  ];

  return (
    <Stack spacing={3}>
      <SectionCard
        title="Operational Snapshot"
        subtitle={`Last updated ${new Date(snapshot.generatedAt).toLocaleTimeString()}`}
        action={<Chip color="success" label={`Network ${snapshot.systemHealth.networkScore}%`} />}
      >
        <Alert variant="outlined" severity="info" sx={{ borderRadius: 4 }}>
          The dashboard is ready for live Wi-Fi signal and AI data, and currently includes a realtime simulation fallback for demos and development.
        </Alert>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, minmax(0, 1fr))",
            xl: "repeat(4, minmax(0, 1fr))"
          },
          gap: 2
        }}
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "1.7fr 1fr" },
          gap: 2
        }}
      >
        <SectionCard
          title="Motion & Occupancy Trend"
          subtitle="Combined room activity signals over the last operating window"
          minHeight={360}
        >
          <Box height={280}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={snapshot.analytics}>
                <defs>
                  <linearGradient id="motionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1A73E8" stopOpacity={0.38} />
                    <stop offset="100%" stopColor="#1A73E8" stopOpacity={0.04} />
                  </linearGradient>
                  <linearGradient id="occupancyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34A853" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#34A853" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="motion" stroke="#1A73E8" fill="url(#motionGradient)" strokeWidth={3} />
                <Area type="monotone" dataKey="occupancy" stroke="#34A853" fill="url(#occupancyGradient)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </SectionCard>

        <SectionCard
          title="AI Predictions"
          subtitle="Top forward-looking inferences from the prediction service"
          minHeight={360}
        >
          <Stack spacing={2.25}>
            {snapshot.predictions.map((prediction) => (
              <Box
                key={prediction.id}
                sx={{
                  p: 2,
                  borderRadius: 4,
                  bgcolor: alpha("#1A73E8", 0.06),
                  border: `1px solid ${alpha("#1A73E8", 0.12)}`
                }}
              >
                <Stack direction="row" justifyContent="space-between" spacing={2} mb={1}>
                  <Typography variant="subtitle1">{prediction.title}</Typography>
                  <Chip color="primary" label={prediction.horizon} size="small" />
                </Stack>
                <Typography color="text.secondary" variant="body2" mb={1.5}>
                  {prediction.roomName}
                </Typography>
                <LinearProgress
                  value={prediction.probability * 100}
                  variant="determinate"
                  sx={{ height: 10, borderRadius: 999, mb: 1.25 }}
                />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {Math.round(prediction.probability * 100)}% confidence
                </Typography>
                <Typography color="text.secondary" variant="body2" mt={1}>
                  {prediction.recommendedAction}
                </Typography>
              </Box>
            ))}
          </Stack>
        </SectionCard>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1.15fr 1fr 1fr" },
          gap: 2
        }}
      >
        <SectionCard title="Room Heat Map" subtitle="Color intensity tracks live motion and occupancy conditions">
          <Box className="heat-grid">
            {snapshot.rooms.map((room) => (
              <Box
                className="heat-cell"
                key={room.id}
                sx={{
                  background: heatColor(room),
                  border: `1px solid ${alpha("#0F172A", 0.08)}`
                }}
              >
                <Box>
                  <Typography variant="subtitle1">{room.name}</Typography>
                  <Typography color="text.secondary" variant="body2">
                    {room.floor}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Motion score {room.motionScore}</Typography>
                  <Typography variant="body2">Occupancy {room.occupancy}/{room.capacity}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </SectionCard>

        <SectionCard title="Recent Alerts" subtitle="Priority incidents ranked by severity">
          <List disablePadding>
            {snapshot.alerts.slice(0, 4).map((alert, index) => (
              <Box key={alert.id}>
                <ListItem disableGutters sx={{ py: 1.25, alignItems: "flex-start" }}>
                  <ListItemText
                    primary={alert.title}
                    secondary={
                      <>
                        <Typography component="span" display="block" variant="body2" color="text.secondary">
                          {alert.roomName} • {alert.timestamp}
                        </Typography>
                        <Typography component="span" display="block" variant="body2" color="text.secondary" mt={0.5}>
                          {alert.description}
                        </Typography>
                      </>
                    }
                  />
                  <Chip
                    color={alert.severity === "critical" ? "error" : alert.severity === "warning" ? "warning" : "info"}
                    label={alert.severity}
                    size="small"
                  />
                </ListItem>
                {index < 3 ? <Divider /> : null}
              </Box>
            ))}
          </List>
        </SectionCard>

        <SectionCard title="Camera Preview" subtitle="Motion-correlated camera surfaces">
          <Stack spacing={2}>
            {snapshot.cameras.slice(0, 2).map((camera) => (
              <Box key={camera.id}>
                <Box className="camera-preview" sx={{ p: 2.5, color: "#F8FAFC" }}>
                  <Typography variant="h6">{camera.name}</Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    {camera.previewLabel}
                  </Typography>
                  <Chip
                    label={camera.motion ? "Motion detected" : "Idle"}
                    color={camera.motion ? "warning" : "success"}
                    size="small"
                    sx={{ mt: 2 }}
                  />
                </Box>
                <Typography variant="body2" mt={1.25}>
                  {camera.roomName}
                </Typography>
              </Box>
            ))}
          </Stack>
        </SectionCard>
      </Box>

      <SectionCard title="Motion Timeline" subtitle="Latest classified activity events across the network">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "repeat(3, minmax(0, 1fr))" },
            gap: 2
          }}
        >
          {snapshot.motionTimeline.map((event) => (
            <Box
              key={event.id}
              sx={{
                p: 2.25,
                borderRadius: 4,
                border: `1px solid ${alpha("#0F172A", 0.08)}`,
                bgcolor: alpha("#FFFFFF", 0.72)
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="subtitle1">{event.roomName}</Typography>
                <Chip label={event.timestamp} size="small" />
              </Stack>
              <Typography variant="body2">{event.activity}</Typography>
              <Typography color="text.secondary" variant="body2" mt={1}>
                Confidence {Math.round(event.confidence * 100)}% • Intensity {event.intensity} • {event.source}
              </Typography>
            </Box>
          ))}
        </Box>
      </SectionCard>
    </Stack>
  );
}
