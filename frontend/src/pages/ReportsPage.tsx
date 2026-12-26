import { Box, Chip, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface ReportsPageProps {
  snapshot: DashboardSnapshot;
}

export function ReportsPage({ snapshot }: ReportsPageProps) {
  return (
    <Stack spacing={3}>
      <SectionCard
        title="Reports"
        subtitle="Scheduled exports for security, occupancy, analytics, and executive visibility"
        action={<Chip color="primary" label={`${snapshot.reports.length} report jobs`} />}
      >
        <Typography color="text.secondary" variant="body2">
          PDF, CSV, and future branded executive decks can all be generated from the same report metadata objects.
        </Typography>
      </SectionCard>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          gap: 2
        }}
      >
        {[
          "Daily occupancy digest",
          "Weekly anomaly forecast",
          "Critical incident package"
        ].map((title) => (
          <Box
            key={title}
            sx={{
              p: 2.25,
              borderRadius: 4,
              bgcolor: alpha("#1A73E8", 0.06),
              border: `1px solid ${alpha("#1A73E8", 0.12)}`
            }}
          >
            <Typography variant="h6">{title}</Typography>
            <Typography color="text.secondary" variant="body2" mt={1}>
              Scheduled, on-demand, and policy-triggered exports can be configured here.
            </Typography>
          </Box>
        ))}
      </Box>

      <SectionCard title="Recent Report Activity" subtitle="Current and recently completed report jobs">
        <Stack spacing={1.5}>
          {snapshot.reports.map((report) => (
            <Box
              key={report.id}
              sx={{
                p: 2,
                borderRadius: 4,
                border: `1px solid ${alpha("#0F172A", 0.08)}`
              }}
            >
              <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" spacing={1}>
                <Box>
                  <Typography variant="subtitle1">{report.name}</Typography>
                  <Typography color="text.secondary" variant="body2">
                    {report.type} • Owner {report.owner}
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1}>
                  <Chip label={report.generatedAt} size="small" />
                  <Chip
                    color={report.status === "ready" ? "success" : report.status === "running" ? "warning" : "error"}
                    label={report.status}
                    size="small"
                  />
                </Stack>
              </Stack>
            </Box>
          ))}
        </Stack>
      </SectionCard>
    </Stack>
  );
}

