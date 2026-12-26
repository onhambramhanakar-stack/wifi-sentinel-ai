import { alpha, createTheme } from "@mui/material/styles";

const palette = {
  primary: "#1A73E8",
  secondary: "#34A853",
  warning: "#FBBC05",
  danger: "#EA4335",
  background: "#F8F9FA",
  dark: "#111827",
  surface: "#FFFFFF",
  border: "#E5E7EB"
};

export const getAppTheme = (mode: "light" | "dark") =>
  createTheme({
    palette: {
      mode,
      primary: { main: palette.primary },
      secondary: { main: palette.secondary },
      warning: { main: palette.warning },
      error: { main: palette.danger },
      background: {
        default: mode === "light" ? palette.background : palette.dark,
        paper: mode === "light" ? palette.surface : "#182131"
      },
      divider: mode === "light" ? palette.border : alpha("#FFFFFF", 0.1),
      text: {
        primary: mode === "light" ? "#0F172A" : "#F8FAFC",
        secondary: mode === "light" ? "#475569" : "#CBD5E1"
      }
    },
    shape: {
      borderRadius: 16
    },
    typography: {
      fontFamily: 'Roboto, "Segoe UI", sans-serif',
      h1: {
        fontFamily: '"Google Sans", "Product Sans", "Segoe UI", sans-serif',
        fontWeight: 700
      },
      h2: {
        fontFamily: '"Google Sans", "Product Sans", "Segoe UI", sans-serif',
        fontWeight: 700
      },
      h3: {
        fontFamily: '"Google Sans", "Product Sans", "Segoe UI", sans-serif',
        fontWeight: 700
      },
      h4: {
        fontFamily: '"Google Sans", "Product Sans", "Segoe UI", sans-serif',
        fontWeight: 700
      },
      h5: {
        fontFamily: '"Google Sans", "Product Sans", "Segoe UI", sans-serif',
        fontWeight: 700
      },
      h6: {
        fontFamily: '"Google Sans", "Product Sans", "Segoe UI", sans-serif',
        fontWeight: 700
      }
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: mode === "light" ? palette.background : palette.dark,
            backgroundImage:
              mode === "light"
                ? "radial-gradient(circle at top right, rgba(26,115,232,0.10), transparent 28%), radial-gradient(circle at bottom left, rgba(52,168,83,0.10), transparent 22%)"
                : "radial-gradient(circle at top right, rgba(26,115,232,0.18), transparent 28%), radial-gradient(circle at bottom left, rgba(52,168,83,0.12), transparent 22%)",
            margin: 0
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 24,
            border: `1px solid ${mode === "light" ? palette.border : alpha("#FFFFFF", 0.08)}`,
            boxShadow:
              mode === "light"
                ? "0 24px 48px rgba(15, 23, 42, 0.08)"
                : "0 24px 48px rgba(0, 0, 0, 0.32)"
          }
        }
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 999
          }
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            textTransform: "none",
            fontWeight: 600
          }
        }
      }
    }
  });

