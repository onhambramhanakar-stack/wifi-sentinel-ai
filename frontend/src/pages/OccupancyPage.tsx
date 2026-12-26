import { Box, Chip, LinearProgress, Stack, Typography } from "@mui/material";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface OccupancyPageProps {
  snapshot: DashboardSnapshot;
}

export function OccupancyPage({ snapshot }: OccupancyPageProps) {
  return (
    <Stack spacing={3}>
      <SectionCard
        title="Occupancy Intelligence"
        subtitle="Room counts inferred from Wi-Fi signal disruption and movement clusters"
        action={<Chip color="success" label={`${snapshot.stats.occupancy} people inferred`} />}
      >
        <Typography color="text.secondary" variant="body2">
          This layer is structured for policy thresholds, crowding alerts, and future evacuation guidance workflows.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "1.2fr 1fr" },
          gap: 2
        }}
      >
        <SectionCard title="Occupancy Trend" subtitle="Aggregate occupancy over time" minHeight={340}>
          <Box height={260}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={snapshot.analytics}>
                <defs>
                  <linearGradient id="occupancyPageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34A853" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#34A853" stopOpacity={0.06} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="occupancy" stroke="#34A853" strokeWidth={3} fill="url(#occupancyPageGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        </SectionCard>

        <SectionCard title="Room Capacity Load" subtitle="Occupancy against configured capacity">
          <Stack spacing={2}>
            {snapshot.rooms.map((room) => {
              const percent = Math.round((room.occupancy / room.capacity) * 100);

              return (
                <Box key={room.id}>
                  <Stack direction="row" justifyContent="space-between" mb={0.75}>
                    <Typography variant="subtitle1">{room.name}</Typography>
                    <Typography variant="body2">
                      {room.occupancy}/{room.capacity}
                    </Typography>
                  </Stack>
                  <LinearProgress
                    value={percent}
                    variant="determinate"
                    color={percent > 80 ? "warning" : "success"}
                    sx={{ height: 10, borderRadius: 999 }}
                  />
                </Box>
              );
            })}
          </Stack>
        </SectionCard>
      </Box>
    </Stack>
  );
}

