import { Box, Chip, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { SectionCard } from "../components/widgets/SectionCard";
import type { DashboardSnapshot } from "../types";

interface UsersPageProps {
  snapshot: DashboardSnapshot;
}

export function UsersPage({ snapshot }: UsersPageProps) {
  return (
    <Stack spacing={3}>
      <SectionCard
        title="Users & Access"
        subtitle="Seeded account management view for future RBAC and SSO integration"
        action={<Chip color="primary" label={`${snapshot.users.length} users`} />}
      >
        <Typography color="text.secondary" variant="body2">
          Authentication is JWT-based today and intentionally isolated so enterprise identity providers can be integrated later.
        </Typography>
      </SectionCard>

      <SectionCard title="User Directory" subtitle="Roles, account state, and recent activity">
        <Stack spacing={1.5}>
          {snapshot.users.map((user) => (
            <Box
              key={user.id}
              sx={{
                p: 2.25,
                borderRadius: 4,
                bgcolor: alpha("#FFFFFF", 0.72),
                border: `1px solid ${alpha("#0F172A", 0.08)}`
              }}
            >
              <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" spacing={1}>
                <Box>
                  <Typography variant="subtitle1">{user.name}</Typography>
                  <Typography color="text.secondary" variant="body2">
                    {user.email} • {user.role}
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1}>
                  <Chip
                    color={user.status === "active" ? "success" : user.status === "invited" ? "info" : "error"}
                    label={user.status}
                    size="small"
                  />
                  <Chip label={user.lastActive} size="small" />
                </Stack>
              </Stack>
            </Box>
          ))}
        </Stack>
      </SectionCard>
    </Stack>
  );
}

