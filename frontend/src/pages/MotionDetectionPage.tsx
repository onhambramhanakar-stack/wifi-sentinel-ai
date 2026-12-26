import { Box, Chip, LinearProgress, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface MotionDetectionPageProps {
  snapshot: DashboardSnapshot;
}

export function MotionDetectionPage({ snapshot }: MotionDetectionPageProps) {
  const roomMotion = snapshot.rooms.map((room) => ({
    name: room.name,
    motion: room.motionScore
  }));

  return (
    <Stack spacing={3}>
      <SectionCard
        title="Motion Detection"
        subtitle="Wi-Fi signal changes translated into room-level motion events"
        action={<Chip color="error" label={`${snapshot.motionTimeline.length} recent events`} />}
      >
        <Typography color="text.secondary" variant="body2">
          The UI is ready for future activity recognition and fall detection labels from the Python inference service.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "1.2fr 1fr" },
          gap: 2
        }}
      >
        <SectionCard title="Room Motion Intensity" subtitle="Normalized signal-based activity scores" minHeight={340}>
          <Box height={260}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roomMotion}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="motion" radius={[10, 10, 0, 0]} fill="#1A73E8" />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </SectionCard>

        <SectionCard title="Classifier Confidence" subtitle="Latest event confidence and intensity levels">
          <Stack spacing={2}>
            {snapshot.motionTimeline.map((event) => (
              <Box
                key={event.id}
                sx={{
                  p: 2,
                  borderRadius: 4,
                  border: `1px solid ${alpha("#0F172A", 0.08)}`
                }}
              >
                <Stack direction="row" justifyContent="space-between" spacing={2} mb={1}>
                  <Typography variant="subtitle1">{event.roomName}</Typography>
                  <Chip label={event.timestamp} size="small" />
                </Stack>
                <Typography color="text.secondary" variant="body2" mb={1.25}>
                  {event.activity}
                </Typography>
                <LinearProgress
                  value={event.confidence * 100}
                  variant="determinate"
                  sx={{ height: 9, borderRadius: 999, mb: 1 }}
                />
                <Typography variant="body2">
                  Confidence {Math.round(event.confidence * 100)}% • Intensity {event.intensity}
                </Typography>
              </Box>
            ))}
          </Stack>
        </SectionCard>
      </Box>
    </Stack>
  );
}
