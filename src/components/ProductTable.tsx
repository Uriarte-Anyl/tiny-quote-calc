import { FileText, Folder, Highlighter, NotebookPen, Pen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Product, Quantities } from "../types";
import { formatPeso } from "../utils/quoteCalculations";

// The number is the product id from data/products.ts
const productIcons: Record<number, typeof Pen> = {
  1: Pen,
  2: NotebookPen,
  3: Folder,
  4: Highlighter,
  5: FileText,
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
    <Card className="shadow-xs">
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => {
              const Icon = productIcons[product.id] || FileText;

              return (
                <TableRow key={product.id}>
                  <TableCell className="py-3">
                    <div className="flex items-center gap-3">
                      <Icon size={16} className="text-secondary" />
                      {product.name}
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {formatPeso(product.price)}
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min={0}
                      placeholder="0"
                      aria-label={product.name + " quantity"}
                      className="ml-auto w-20"
                      value={quantities[product.id] || ""}
                      onChange={(event) =>
                        handleChange(product.id, event.target.value)
                      }
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
