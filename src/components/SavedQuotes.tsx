import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import type { SavedQuote } from "../types";
import { formatPeso } from "../utils/quoteCalculations";

export default function SavedQuotes({ quotes }: { quotes: SavedQuote[] }) {
  return (
    <Card>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>CUSTOMER</TableCell>
              <TableCell>ITEMS</TableCell>
              <TableCell>SAVED</TableCell>
              <TableCell align="right">TOTAL</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {quotes.length === 0 && (
              <TableRow>
                <TableCell colSpan={4}>No saved quotes yet.</TableCell>
              </TableRow>
            )}
            {quotes.map((quote) => (
              <TableRow key={quote.id} hover>
                <TableCell>{quote.customerName}</TableCell>
                <TableCell>{quote.items.join(", ")}</TableCell>
                <TableCell>{quote.savedAt}</TableCell>
                <TableCell align="right">{formatPeso(quote.total)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}
