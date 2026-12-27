import { ArrowUpDown, ListFilter, Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { getVisibleProducts } from "../utils/productFilters";
import type { AvailabilityFilter, SortOrder } from "../utils/productFilters";
import {
  formatMoney,
  limitQuantity,
  maxQuantity,
} from "../utils/quoteCalculations";

type Props = {
  products: Product[];
  quantities: Quantities;
  onQuantityChange: (productId: number, quantity: number) => void;
};

// Hides the browser's small arrows so the number sits in the center
const hideArrows =
  "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none";

const filterLabels = {
  all: "All",
  available: "Available",
  unavailable: "Unavailable",
};
const sortLabels = {
  default: "Default",
  lowToHigh: "Low to high",
  highToLow: "High to low",
};

export default function ProductTable({
  products,
  quantities,
  onQuantityChange,
}: Props) {
  const [filter, setFilter] = useState<AvailabilityFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");

  const visibleProducts = getVisibleProducts(products, filter, sortOrder);

  function changeTo(productId: number, quantity: number) {
    onQuantityChange(productId, limitQuantity(quantity));
  }

  // Each click moves to the next option
  function nextFilter() {
    if (filter === "all") {
      setFilter("available");
    } else if (filter === "available") {
      setFilter("unavailable");
    } else {
      setFilter("all");
    }
  }

  function nextSortOrder() {
    if (sortOrder === "default") {
      setSortOrder("lowToHigh");
    } else if (sortOrder === "lowToHigh") {
      setSortOrder("highToLow");
    } else {
      setSortOrder("default");
    }
  }

  return (
    <section className="border-t">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
        <div className="flex gap-1">
          <Button variant="secondary" size="sm">
            Order lines
          </Button>
          <Button variant="ghost" size="sm" disabled>
            Optional products
          </Button>
          <Button variant="ghost" size="sm" disabled>
            Notes
          </Button>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={nextFilter}>
            <ListFilter /> Filter: {filterLabels[filter]}
          </Button>
          <Button variant="ghost" size="sm" onClick={nextSortOrder}>
            <ArrowUpDown /> Price: {sortLabels[sortOrder]}
          </Button>
        </div>
      </div>

      <Table className="min-w-[56rem] table-fixed">
        <TableHeader>
          <TableRow>
            {/* Product has no width, so it takes the leftover space */}
            <TableHead className="border-r px-4">Product</TableHead>
            <TableHead className="w-[15rem] border-r text-center">
              Quantity
            </TableHead>
            <TableHead className="w-[8rem] border-r text-right">
              Unit price
            </TableHead>
            <TableHead className="w-[8rem] border-r text-center">
              Status
            </TableHead>
            <TableHead className="w-[11rem] px-4 text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visibleProducts.map((product) => {
            const quantity = quantities[product.id] || 0;
            let status = "Available";

            if (!product.available) {
              status = "Unavailable";
            } else if (quantity === maxQuantity) {
              status = "Max reached";
            } else if (quantity > 0) {
              status = "Added";
            }

            return (
              <TableRow key={product.id}>
                <TableCell className="border-r px-4 font-semibold whitespace-normal">
                  {product.name}
                </TableCell>
                <TableCell className="border-r">
                  <div className="flex items-center justify-center gap-1">
                    <Input
                      type="number"
                      min={0}
                      max={maxQuantity}
                      placeholder="0"
                      aria-label={product.name + " quantity"}
                      className={"w-24 text-center " + hideArrows}
                      disabled={!product.available}
                      value={quantities[product.id] || ""}
                      onChange={(event) =>
                        changeTo(product.id, Number(event.target.value))
                      }
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={"Add one " + product.name}
                      disabled={!product.available || quantity === maxQuantity}
                      onClick={() => changeTo(product.id, quantity + 1)}
                    >
                      <Plus />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={"Remove one " + product.name}
                      disabled={quantity === 0}
                      onClick={() => changeTo(product.id, quantity - 1)}
                    >
                      <Minus />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={"Clear " + product.name}
                      disabled={quantity === 0}
                      onClick={() => changeTo(product.id, 0)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </TableCell>
                <TableCell className="border-r text-right font-mono">
                  {formatMoney(product.price)}
                </TableCell>
                <TableCell className="border-r text-center">
                  <Badge variant={quantity > 0 ? "secondary" : "outline"}>
                    {status}
                  </Badge>
                </TableCell>
                <TableCell className="px-4 text-right font-mono">
                  {formatMoney(product.price * quantity)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </section>
  );
}
