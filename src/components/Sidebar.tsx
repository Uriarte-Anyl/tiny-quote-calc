import FolderOpenOutlinedIcon from "@mui/icons-material/FolderOpenOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import {
  Box,
  Chip,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

export type Page = "newQuote" | "savedQuotes";

type Props = {
  page: Page;
  savedCount: number;
  onPageChange: (page: Page) => void;
};

export default function Sidebar({ page, savedCount, onPageChange }: Props) {
  return (
    // xs = phone screens, md = wider screens
    <Box
      component="nav"
      sx={{
        width: { xs: "100%", md: 240 },
        flexShrink: 0,
        backgroundColor: "white",
        borderRight: { md: "1px solid" },
        borderBottom: { xs: "1px solid", md: "none" },
        borderColor: { xs: "divider", md: "divider" },
        padding: 2,
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 700, marginBottom: 2 }}>
        QuoteDesk
      </Typography>
      <List disablePadding>
        <ListItemButton
          selected={page === "newQuote"}
          onClick={() => onPageChange("newQuote")}
          sx={{ borderRadius: "8px" }}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <RequestQuoteOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="New quote" />
        </ListItemButton>
        <ListItemButton
          selected={page === "savedQuotes"}
          onClick={() => onPageChange("savedQuotes")}
          sx={{ borderRadius: "8px" }}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <FolderOpenOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Saved quotes" />
          <Chip label={savedCount} size="small" />
        </ListItemButton>
      </List>
    </Box>
  );
}
