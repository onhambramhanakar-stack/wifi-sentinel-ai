import { Box, Chip, LinearProgress, Stack, Typography } from "@mui/material";
import { Radar, RadarChart, PolarAngleAxis, PolarGrid, ResponsiveContainer } from "recharts";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface PredictionsPageProps {
  snapshot: DashboardSnapshot;
}

export function PredictionsPage({ snapshot }: PredictionsPageProps) {
  const chartData = snapshot.predictions.map((prediction) => ({
    subject: prediction.roomName.split(" ")[0],
    score: Math.round(prediction.probability * 100)
  }));

  return (
    <Stack spacing={3}>
      <SectionCard
        title="AI Predictions"
        subtitle="Forecasting, anomaly warning, and occupancy surge projections"
        action={<Chip color="secondary" label={`${snapshot.predictions.length} active forecasts`} />}
      >
        <Typography color="text.secondary" variant="body2">
          The backend already exposes a Python AI boundary, so trained models can replace the heuristic predictor without changing the UI contract.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "0.9fr 1.1fr" },
          gap: 2
        }}
      >
        <SectionCard title="Prediction Radar" subtitle="Relative confidence by target zone" minHeight={360}>
          <Box height={280}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={chartData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <Radar dataKey="score" stroke="#1A73E8" fill="#1A73E8" fillOpacity={0.45} />
              </RadarChart>
            </ResponsiveContainer>
          </Box>
        </SectionCard>

        <SectionCard title="Recommended Actions" subtitle="Forward-looking interventions generated from the model output">
          <Stack spacing={2}>
            {snapshot.predictions.map((prediction) => (
              <Box key={prediction.id}>
                <Stack direction="row" justifyContent="space-between" mb={0.75}>
                  <Typography variant="subtitle1">{prediction.title}</Typography>
                  <Chip label={prediction.horizon} size="small" />
                </Stack>
                <Typography color="text.secondary" variant="body2" mb={1}>
                  {prediction.roomName}
                </Typography>
                <LinearProgress
                  value={prediction.probability * 100}
                  variant="determinate"
                  sx={{ height: 9, borderRadius: 999, mb: 1 }}
                />
                <Typography variant="body2" mb={0.75}>
                  {Math.round(prediction.probability * 100)}% confidence
                </Typography>
                <Typography color="text.secondary" variant="body2">
                  {prediction.recommendedAction}
                </Typography>
              </Box>
            ))}
          </Stack>
        </SectionCard>
      </Box>
    </Stack>
  );
}

