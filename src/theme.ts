import { createTheme } from "@mui/material";

export const monoFont = "'JetBrains Mono', monospace";

const softShadow = "0 1px 3px rgba(16, 24, 40, 0.08)";

export const theme = createTheme({
  palette: {
    primary: { main: "#2563eb" },
    background: { default: "#f6f7f9" },
    text: { primary: "#111827", secondary: "#6b7280" },
    divider: "#e8eaee",
  },
  typography: { fontFamily: "Inter, sans-serif" },
  shape: { borderRadius: 10 },
  components: {
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: { root: { boxShadow: softShadow } },
    },
    MuiButton: {
      styleOverrides: { root: { textTransform: "none", fontWeight: 600 } },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { fontFamily: monoFont, fontSize: 12, color: "#6b7280" },
      },
    },
  },
});
