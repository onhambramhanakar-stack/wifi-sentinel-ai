import {
  ApartmentRounded,
  AssessmentRounded,
  CameraAltRounded,
  DashboardRounded,
  DirectionsRunRounded,
  InsightsRounded,
  LogoutRounded,
  MenuRounded,
  MonitorHeartRounded,
  NotificationsActiveRounded,
  PeopleRounded,
  PsychologyAltRounded,
  SensorsRounded,
  SettingsRounded,
  ShieldRounded,
  TuneRounded,
  WifiRounded
} from "@mui/icons-material";
import {
  AppBar,
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import type { SystemHealth } from "../../types";

const drawerWidth = 300;

const navigationItems = [
  { label: "Dashboard", path: "/", icon: <DashboardRounded /> },
  { label: "Live Monitoring", path: "/live-monitoring", icon: <MonitorHeartRounded /> },
  { label: "Building Map", path: "/building-map", icon: <ApartmentRounded /> },
  { label: "Motion Detection", path: "/motion-detection", icon: <DirectionsRunRounded /> },
  { label: "Occupancy", path: "/occupancy", icon: <PeopleRounded /> },
  { label: "Alerts", path: "/alerts", icon: <NotificationsActiveRounded /> },
  { label: "Cameras", path: "/cameras", icon: <CameraAltRounded /> },
  { label: "Analytics", path: "/analytics", icon: <InsightsRounded /> },
  { label: "AI Predictions", path: "/predictions", icon: <PsychologyAltRounded /> },
  { label: "Reports", path: "/reports", icon: <AssessmentRounded /> },
  { label: "Users", path: "/users", icon: <ShieldRounded /> },
  { label: "Devices", path: "/devices", icon: <SensorsRounded /> },
  { label: "Settings", path: "/settings", icon: <SettingsRounded /> }
];

const statusColor = (status: string) =>
  status === "online" ? "success" : status === "warning" ? "warning" : "error";

interface AppShellProps {
  mode: "light" | "dark";
  onToggleTheme: () => void;
  onLogout: () => void;
  systemHealth: SystemHealth;
  loading: boolean;
}

export function AppShell({
  mode,
  onToggleTheme,
  onLogout,
  systemHealth,
  loading
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", p: 2 }}>
      <Stack spacing={0.5} mb={3} px={1}>
        <Typography variant="h5">Guardian Wi-Fi</Typography>
        <Typography color="text.secondary" variant="body2">
          Device-free motion intelligence and occupancy awareness.
        </Typography>
      </Stack>

      <List sx={{ flexGrow: 1 }}>
        {navigationItems.map((item) => {
          const selected = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              selected={selected}
              sx={{
                mb: 0.5,
                borderRadius: 3,
                "&.Mui-selected": {
                  bgcolor: alpha("#1A73E8", 0.12),
                  color: "primary.main"
                },
                "&.Mui-selected:hover": {
                  bgcolor: alpha("#1A73E8", 0.16)
                }
              }}
            >
              <ListItemIcon sx={{ color: selected ? "primary.main" : "text.secondary", minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>

      <Divider sx={{ my: 2 }} />

      <Box
        sx={{
          p: 2.5,
          borderRadius: 4,
          bgcolor: alpha("#1A73E8", 0.08),
          border: `1px solid ${alpha("#1A73E8", 0.12)}`
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.2} mb={1.5}>
          <WifiRounded color="primary" />
          <Typography variant="subtitle1">System Health</Typography>
        </Stack>
        <Stack direction="row" flexWrap="wrap" gap={1} mb={1.5}>
          <Chip color={statusColor(systemHealth.api)} label={`API ${systemHealth.api}`} size="small" />
          <Chip
            color={statusColor(systemHealth.signalEngine)}
            label={`Signal ${systemHealth.signalEngine}`}
            size="small"
          />
          <Chip color={statusColor(systemHealth.ai)} label={`AI ${systemHealth.ai}`} size="small" />
        </Stack>
        <Typography color="text.secondary" variant="body2">
          {systemHealth.devicesOnline} devices online, network score {systemHealth.networkScore}%.
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <AppBar
        position="fixed"
        color="transparent"
        elevation={0}
        sx={{
          width: { lg: `calc(100% - ${drawerWidth}px)` },
          ml: { lg: `${drawerWidth}px` },
          backdropFilter: "blur(16px)",
          borderBottom: (theme) => `1px solid ${theme.palette.divider}`
        }}
      >
        <Toolbar sx={{ minHeight: 76 }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1.5, display: { lg: "none" } }}
          >
            <MenuRounded />
          </IconButton>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6">Enterprise Security Dashboard</Typography>
            <Typography color="text.secondary" variant="body2">
              Live Wi-Fi telemetry, AI inferences, and room intelligence in one view.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label={loading ? "Syncing..." : `Network ${systemHealth.networkScore}%`}
              color={loading ? "warning" : "success"}
            />
            <Button startIcon={<TuneRounded />} onClick={onToggleTheme} variant="outlined">
              {mode === "light" ? "Dark theme" : "Light theme"}
            </Button>
            <Button startIcon={<LogoutRounded />} onClick={onLogout} variant="contained">
              Sign out
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { lg: drawerWidth }, flexShrink: { lg: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", lg: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" }
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", lg: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box", borderRight: 0 }
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, mt: "76px" }}>
        <Outlet />
      </Box>
    </Box>
  );
}
