import { Box, Chip, Stack, Typography } from "@mui/material";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface AnalyticsPageProps {
  snapshot: DashboardSnapshot;
}

export function AnalyticsPage({ snapshot }: AnalyticsPageProps) {
  return (
    <Stack spacing={3}>
      <SectionCard
        title="Analytics"
        subtitle="Trends across motion intensity, occupancy, signal quality, and environmental risk"
        action={<Chip color="primary" label="Daily overview" />}
      >
        <Typography color="text.secondary" variant="body2">
          This module is ready for drill-down filters, custom date ranges, and exportable historical dashboards.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "1fr 1fr" },
          gap: 2
        }}
      >
        <SectionCard title="Motion vs Occupancy" subtitle="Cross-correlated activity trend" minHeight={340}>
          <Box height={260}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={snapshot.analytics}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="motion" stroke="#1A73E8" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="occupancy" stroke="#34A853" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </SectionCard>

        <SectionCard title="Signal Quality vs Risk" subtitle="Network health and anomaly pressure" minHeight={340}>
          <Box height={260}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={snapshot.analytics}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="signal" fill="#1A73E8" radius={[8, 8, 0, 0]} />
                <Bar dataKey="risk" fill="#EA4335" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </SectionCard>
      </Box>
    </Stack>
  );
}

