import { Box, Stack, Typography } from "@mui/material";
import { useState } from "react";
import OrderSummary from "./components/OrderSummary";
import ProductTable from "./components/ProductTable";
import SavedQuotes from "./components/SavedQuotes";
import Sidebar from "./components/Sidebar";
import type { Page } from "./components/Sidebar";
import StatCards from "./components/StatCards";
import { products } from "./data/products";
import type { Quantities, SavedQuote } from "./types";
import {
  calculateDiscount,
  calculateItemCount,
  calculateSubtotal,
  getOrderLines,
} from "./utils/quoteCalculations";
import { loadQuotes, storeQuotes } from "./utils/quoteStorage";

export default function App() {
  const [page, setPage] = useState<Page>("newQuote");
  const [quantities, setQuantities] = useState<Quantities>({});
  const [customerName, setCustomerName] = useState("");
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>(loadQuotes);

  const lines = getOrderLines(products, quantities);
  const itemCount = calculateItemCount(products, quantities);
  const subtotal = calculateSubtotal(products, quantities);
  const discount = calculateDiscount(subtotal);

  function changeQuantity(productId: number, quantity: number) {
    // Copy the old quantities (...), then update one product
    setQuantities({ ...quantities, [productId]: quantity });
  }

  function saveQuote() {
    const items: string[] = [];

    for (const line of lines) {
      items.push(line.quantity + " x " + line.name);
    }

    const newQuote: SavedQuote = {
      id: Date.now(),
      customerName: customerName || "Unnamed customer",
      savedAt: new Date().toLocaleString(),
      items: items,
      total: subtotal - discount,
    };

    const updatedQuotes = [newQuote, ...savedQuotes];
    setSavedQuotes(updatedQuotes);
    storeQuotes(updatedQuotes);

    setQuantities({});
    setCustomerName("");
    setPage("savedQuotes");
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        minHeight: "100vh",
      }}
    >
      <Sidebar
        page={page}
        savedCount={savedQuotes.length}
        onPageChange={setPage}
      />

      <Box
        component="main"
        sx={{ flexGrow: 1, minWidth: 0, padding: { xs: 2, md: 4 } }}
      >
        <Stack spacing={3}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {page === "newQuote" ? "New quote" : "Saved quotes"}
          </Typography>

          {page === "newQuote" && (
            <>
              <StatCards
                itemCount={itemCount}
                subtotal={subtotal}
                discount={discount}
              />
              <Box
                sx={{
                  display: "grid",
                  gap: 2,
                  alignItems: "start",
                  gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" },
                }}
              >
                <ProductTable
                  products={products}
                  quantities={quantities}
                  onQuantityChange={changeQuantity}
                />
                <OrderSummary
                  lines={lines}
                  subtotal={subtotal}
                  discount={discount}
                  customerName={customerName}
                  onCustomerNameChange={setCustomerName}
                  onSave={saveQuote}
                />
              </Box>
            </>
          )}

          {page === "savedQuotes" && <SavedQuotes quotes={savedQuotes} />}
        </Stack>
      </Box>
    </Box>
  );
}
