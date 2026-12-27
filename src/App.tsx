import { useState } from "react";
import OrderSummary from "./components/OrderSummary";
import ProductTable from "./components/ProductTable";
import QuoteHeader from "./components/QuoteHeader";
import SavedQuotes from "./components/SavedQuotes";
import Sidebar from "./components/Sidebar";
import type { Page } from "./components/Sidebar";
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
  const discount = calculateDiscount(subtotal, itemCount);

  // Example result: Q-0001
  const quoteNumber = "Q-" + String(savedQuotes.length + 1).padStart(4, "0");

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
    <div className="bg-background flex min-h-screen flex-col md:flex-row">
      <Sidebar page={page} onPageChange={setPage} />

      <main className="bg-card m-2 min-w-0 flex-1 rounded-lg border shadow-xs">
        {page === "newQuote" && (
          <>
            <QuoteHeader
              quoteNumber={quoteNumber}
              customerName={customerName}
              canSave={lines.length > 0}
              onCustomerNameChange={setCustomerName}
              onSave={saveQuote}
            />
            <ProductTable
              products={products}
              quantities={quantities}
              onQuantityChange={changeQuantity}
            />
            <OrderSummary
              itemCount={itemCount}
              subtotal={subtotal}
              discount={discount}
            />
          </>
        )}

        {page === "savedQuotes" && <SavedQuotes quotes={savedQuotes} />}
      </main>
    </div>
  );
}
