import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { SavedQuote } from "../types";
import { formatMoney } from "../utils/quoteCalculations";

export default function SavedQuotes({ quotes }: { quotes: SavedQuote[] }) {
  return (
    <section>
      <h1 className="p-6 text-lg font-semibold">Saved quotes</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="border-r px-4">Customer</TableHead>
            <TableHead className="border-r">Items</TableHead>
            <TableHead className="border-r">Saved</TableHead>
            <TableHead className="border-r">Status</TableHead>
            <TableHead className="px-4 text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {quotes.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="px-4">
                No saved quotes yet.
              </TableCell>
            </TableRow>
          )}
          {quotes.map((quote) => (
            <TableRow key={quote.id}>
              <TableCell className="border-r px-4 font-semibold">
                {quote.customerName}
              </TableCell>
              <TableCell className="border-r whitespace-normal">
                <div className="flex flex-wrap gap-1">
                  {quote.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell className="border-r">{quote.savedAt}</TableCell>
              <TableCell className="border-r">
                <Badge variant="outline">Saved</Badge>
              </TableCell>
              <TableCell className="px-4 text-right font-mono">
                {formatMoney(quote.total)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
