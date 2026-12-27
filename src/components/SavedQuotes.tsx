import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { SavedQuote } from "../types";
import { formatPeso } from "../utils/quoteCalculations";

export default function SavedQuotes({ quotes }: { quotes: SavedQuote[] }) {
  return (
    <Card className="shadow-xs">
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Saved</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {quotes.length === 0 && (
              <TableRow>
                <TableCell colSpan={4}>No saved quotes yet.</TableCell>
              </TableRow>
            )}
            {quotes.map((quote) => (
              <TableRow key={quote.id}>
                <TableCell>{quote.customerName}</TableCell>
                <TableCell className="whitespace-normal">
                  {quote.items.join(", ")}
                </TableCell>
                <TableCell>{quote.savedAt}</TableCell>
                <TableCell className="text-right font-mono">
                  {formatPeso(quote.total)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
