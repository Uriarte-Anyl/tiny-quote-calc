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
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar
        page={page}
        savedCount={savedQuotes.length}
        onPageChange={setPage}
      />

      <main className="min-w-0 flex-1 space-y-8 p-5 md:p-10">
        <h1 className="text-lg font-semibold">
          {page === "newQuote" ? "New quote" : "Saved quotes"}
        </h1>

        {page === "newQuote" && (
          <>
            <StatCards
              itemCount={itemCount}
              subtotal={subtotal}
              discount={discount}
            />
            <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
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
            </div>
          </>
        )}

        {page === "savedQuotes" && <SavedQuotes quotes={savedQuotes} />}
      </main>
    </div>
  );
}
