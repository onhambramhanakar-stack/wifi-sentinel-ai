import { Box, Chip, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface BuildingMapPageProps {
  snapshot: DashboardSnapshot;
}

export function BuildingMapPage({ snapshot }: BuildingMapPageProps) {
  return (
    <Stack spacing={3}>
      <SectionCard
        title="Building Map"
        subtitle="Live room status cards can later be replaced by SVG or digital twin floor plans"
        action={<Chip color="primary" label={`${snapshot.rooms.length} mapped zones`} />}
      >
        <Typography color="text.secondary" variant="body2">
          Each room tile already exposes the right operational fields for a richer future map layer: occupancy, motion, signal quality, alerts, and camera context.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "1.45fr 0.9fr" },
          gap: 2
        }}
      >
        <SectionCard title="Interactive Floor Layout" subtitle="Rooms grouped by floors and annex spaces">
          <Box className="floor-map-grid">
            {snapshot.rooms.map((room) => (
              <Box className="floor-room" key={room.id}>
                <Stack spacing={1.2} position="relative" zIndex={1}>
                  <Stack direction="row" justifyContent="space-between" spacing={1}>
                    <Typography variant="h6">{room.name}</Typography>
                    <Chip
                      color={room.status === "alert" ? "error" : room.status === "monitoring" ? "warning" : "success"}
                      label={room.status}
                      size="small"
                    />
                  </Stack>
                  <Typography color="text.secondary" variant="body2">
                    {room.floor}
                  </Typography>
                  <Typography variant="body2">Occupancy {room.occupancy}/{room.capacity}</Typography>
                  <Typography variant="body2">Motion score {room.motionScore}</Typography>
                  <Typography variant="body2">Signal quality {room.signalStrength}%</Typography>
                  <Typography color="text.secondary" variant="body2">
                    {room.lastEvent}
                  </Typography>
                </Stack>
              </Box>
            ))}
          </Box>
        </SectionCard>

        <SectionCard title="Response Priority" subtitle="Suggested operator triage order">
          <Stack spacing={1.5}>
            {[...snapshot.rooms]
              .sort((left, right) => right.motionScore - left.motionScore)
              .map((room, index) => (
                <Box
                  key={room.id}
                  sx={{
                    p: 2,
                    borderRadius: 4,
                    bgcolor: alpha(index === 0 ? "#EA4335" : "#1A73E8", 0.08),
                    border: `1px solid ${alpha(index === 0 ? "#EA4335" : "#1A73E8", 0.12)}`
                  }}
                >
                  <Typography variant="subtitle1">
                    #{index + 1} {room.name}
                  </Typography>
                  <Typography color="text.secondary" variant="body2" mt={0.5}>
                    {room.lastEvent}
                  </Typography>
                </Box>
              ))}
          </Stack>
        </SectionCard>
      </Box>
    </Stack>
  );
}

