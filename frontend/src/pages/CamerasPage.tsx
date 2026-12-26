import { Box, Chip, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface CamerasPageProps {
  snapshot: DashboardSnapshot;
}

export function CamerasPage({ snapshot }: CamerasPageProps) {
  return (
    <Stack spacing={3}>
      <SectionCard
        title="Camera Integration"
        subtitle="Video surfaces aligned with Wi-Fi-detected activity hotspots"
        action={<Chip color="primary" label={`${snapshot.cameras.length} linked feeds`} />}
      >
        <Typography color="text.secondary" variant="body2">
          These placeholders are ready for RTSP, WebRTC, or VMS integrations once provider credentials are available.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))", xl: "repeat(3, minmax(0, 1fr))" },
          gap: 2
        }}
      >
        {snapshot.cameras.map((camera) => (
          <SectionCard
            key={camera.id}
            title={camera.name}
            subtitle={camera.roomName}
            action={<Chip color={camera.motion ? "warning" : "success"} label={camera.motion ? "Motion" : "Idle"} />}
          >
            <Box className="camera-preview" sx={{ p: 2.5, color: "#F8FAFC", mb: 2 }}>
              <Typography variant="h6">{camera.previewLabel}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                AI-linked camera surface
              </Typography>
            </Box>
            <Stack direction="row" spacing={1}>
              <Chip
                label={camera.status}
                color={camera.status === "online" ? "success" : camera.status === "warning" ? "warning" : "error"}
                size="small"
              />
              <Chip label="WebRTC ready" size="small" />
            </Stack>
          </SectionCard>
        ))}
      </Box>
    </Stack>
  );
}

