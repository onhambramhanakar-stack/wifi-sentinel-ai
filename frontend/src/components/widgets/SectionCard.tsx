import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  minHeight?: number;
}

export function SectionCard({
  title,
  subtitle,
  action,
  children,
  minHeight
}: SectionCardProps) {
  return (
    <Card
      sx={{
        height: "100%",
        minHeight,
        background: (theme) =>
          theme.palette.mode === "light"
            ? "linear-gradient(180deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.82) 100%)"
            : "linear-gradient(180deg, rgba(24,33,49,0.94) 0%, rgba(24,33,49,0.82) 100%)",
        backdropFilter: "blur(18px)"
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={1.5}
          mb={2.5}
        >
          <Box>
            <Typography variant="h6">{title}</Typography>
            {subtitle ? (
              <Typography color="text.secondary" variant="body2" mt={0.5}>
                {subtitle}
              </Typography>
            ) : null}
          </Box>
          {action}
        </Stack>
        {children}
      </CardContent>
    </Card>
  );
}
