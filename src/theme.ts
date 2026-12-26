import { createTheme } from "@mui/material";

export const monoFont = "'JetBrains Mono', monospace";

// Very light shadow for a flat look
const flatShadow = "0 1px 2px rgba(31, 41, 55, 0.04)";

export const theme = createTheme({
  palette: {
    // Amber orange, with dark button text so it stays readable
    primary: { main: "#d97706", contrastText: "#1f2937" },
    background: { default: "#f7f6f2", paper: "#fdfcfa" },
    text: { primary: "#1f2937", secondary: "#667085" },
    divider: "#e6e4de",
  },
  typography: {
    fontFamily: "Inter, sans-serif",
    fontSize: 12.5,
    h5: { fontSize: "1.125rem", fontWeight: 600 },
    h6: { fontSize: "0.875rem", fontWeight: 600 },
  },
  shape: { borderRadius: 6 },
  components: {
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: { root: { boxShadow: flatShadow } },
    },
    MuiCardContent: {
      styleOverrides: {
        root: { padding: 24, "&:last-child": { paddingBottom: 24 } },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: "none", fontWeight: 600 } },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 4 } },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { padding: "14px 20px" },
        head: {
          fontFamily: monoFont,
          fontSize: 11,
          letterSpacing: "0.06em",
          color: "#667085",
        },
      },
    },
  },
});
