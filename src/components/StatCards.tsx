import { Box, Card, CardContent, Typography } from "@mui/material";
import { monoFont } from "../theme";
import { formatPeso } from "../utils/quoteCalculations";

type Props = {
  itemCount: number;
  subtotal: number;
  discount: number;
};

export default function StatCards({ itemCount, subtotal, discount }: Props) {
  const stats = [
    { label: "Items", value: String(itemCount) },
    { label: "Subtotal", value: formatPeso(subtotal) },
    { label: "Discount", value: formatPeso(discount) },
    { label: "Total", value: formatPeso(subtotal - discount) },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gap: 1.5,
        gridTemplateColumns: { xs: "1fr 1fr", lg: "repeat(4, 1fr)" },
      }}
    >
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              {stat.label}
            </Typography>
            <Typography
              sx={{
                fontFamily: monoFont,
                fontSize: 14,
                fontWeight: 600,
                marginTop: 1,
              }}
            >
              {stat.value}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
