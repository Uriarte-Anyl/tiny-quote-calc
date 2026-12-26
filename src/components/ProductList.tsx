import { Card, CardContent, Stack, TextField, Typography } from "@mui/material";
import type { Product, Quantities } from "../types";
import { formatPeso } from "../utils/quoteCalculations";

type Props = {
  products: Product[];
  quantities: Quantities;
  onQuantityChange: (productId: number, quantity: number) => void;
};

export default function ProductList({
  products,
  quantities,
  onQuantityChange,
}: Props) {
  function handleChange(productId: number, text: string) {
    // Only allow whole numbers that are 0 or higher
    const quantity = Math.max(0, Math.floor(Number(text)));
    onQuantityChange(productId, quantity);
  }

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Products
        </Typography>
        <Stack spacing={2}>
          {/* map creates one row for each product */}
          {products.map((product) => (
            <TextField
              key={product.id}
              type="number"
              label={product.name + " - " + formatPeso(product.price)}
              value={quantities[product.id] || ""}
              placeholder="0"
              onChange={(event) => handleChange(product.id, event.target.value)}
              slotProps={{ htmlInput: { min: 0 } }}
            />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
