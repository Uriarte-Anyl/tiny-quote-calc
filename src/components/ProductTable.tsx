import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import {
  Card,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import type { Product, Quantities } from "../types";
import { formatPeso } from "../utils/quoteCalculations";

// The number is the product id from data/products.ts
const productIcons: Record<number, typeof EditOutlinedIcon> = {
  1: EditOutlinedIcon,
  2: MenuBookOutlinedIcon,
  3: FolderOutlinedIcon,
  4: BorderColorOutlinedIcon,
  5: DescriptionOutlinedIcon,
};

type Props = {
  products: Product[];
  quantities: Quantities;
  onQuantityChange: (productId: number, quantity: number) => void;
};

export default function ProductTable({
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
    <Card>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>PRODUCT</TableCell>
              <TableCell align="right">PRICE</TableCell>
              <TableCell align="right">QUANTITY</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => {
              const Icon = productIcons[product.id] || DescriptionOutlinedIcon;

              return (
                <TableRow key={product.id} hover>
                  <TableCell>
                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{ alignItems: "center" }}
                    >
                      <Icon color="primary" fontSize="small" />
                      <span>{product.name}</span>
                    </Stack>
                  </TableCell>
                  <TableCell align="right">
                    {formatPeso(product.price)}
                  </TableCell>
                  <TableCell align="right">
                    <TextField
                      type="number"
                      size="small"
                      placeholder="0"
                      value={quantities[product.id] || ""}
                      onChange={(event) =>
                        handleChange(product.id, event.target.value)
                      }
                      slotProps={{
                        htmlInput: {
                          min: 0,
                          "aria-label": product.name + " quantity",
                        },
                      }}
                      sx={{ width: 90 }}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}
