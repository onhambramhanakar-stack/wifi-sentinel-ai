import { alpha } from "@mui/material/styles";
import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

type Tone = "primary" | "success" | "warning" | "danger";

const toneMap: Record<Tone, { color: string; bg: string; label: string }> = {
  primary: {
    color: "#1A73E8",
    bg: alpha("#1A73E8", 0.1),
    label: "Stable"
  },
  success: {
    color: "#34A853",
    bg: alpha("#34A853", 0.12),
    label: "Healthy"
  },
  warning: {
    color: "#FBBC05",
    bg: alpha("#FBBC05", 0.14),
    label: "Watch"
  },
  danger: {
    color: "#EA4335",
    bg: alpha("#EA4335", 0.12),
    label: "Action"
  }
};

interface StatCardProps {
  title: string;
  value: string | number;
  caption: string;
  tone: Tone;
  icon: ReactNode;
}

export function StatCard({ title, value, caption, tone, icon }: StatCardProps) {
  const palette = toneMap[tone];

  return (
    <Card
      sx={{
        height: "100%",
        background: `linear-gradient(135deg, ${palette.bg} 0%, rgba(255,255,255,0.92) 78%)`
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
          <Box>
            <Typography color="text.secondary" variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" mt={1} mb={1.25}>
              {value}
            </Typography>
            <Typography color="text.secondary" variant="body2">
              {caption}
            </Typography>
          </Box>
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: 4,
              display: "grid",
              placeItems: "center",
              color: palette.color,
              backgroundColor: palette.bg
            }}
          >
            {icon}
          </Box>
        </Stack>
        <Chip
          label={palette.label}
          size="small"
          sx={{
            mt: 2.5,
            color: palette.color,
            bgcolor: palette.bg,
            fontWeight: 700
          }}
        />
      </CardContent>
    </Card>
  );
}

