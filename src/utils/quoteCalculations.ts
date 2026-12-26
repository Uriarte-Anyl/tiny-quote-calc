import type { Product, Quantities } from "../types";

export const discountMinimum = 100;
const discountRate = 0.1;

export function getOrderLines(products: Product[], quantities: Quantities) {
  const lines = [];

  for (const product of products) {
    const quantity = quantities[product.id] || 0;

    if (quantity > 0) {
      lines.push({
        id: product.id,
        name: product.name,
        quantity: quantity,
        amount: product.price * quantity,
      });
    }
  }

  return lines;
}

export function calculateItemCount(
  products: Product[],
  quantities: Quantities,
) {
  let itemCount = 0;

  for (const line of getOrderLines(products, quantities)) {
    itemCount = itemCount + line.quantity;
  }

  return itemCount;
}

export function calculateSubtotal(products: Product[], quantities: Quantities) {
  let subtotal = 0;

  for (const line of getOrderLines(products, quantities)) {
    subtotal = subtotal + line.amount;
  }

  return subtotal;
}

export function calculateDiscount(subtotal: number) {
  if (subtotal >= discountMinimum) {
    return subtotal * discountRate;
  }

  return 0;
}

export function formatPeso(amount: number) {
  return (
    "₱" +
    amount.toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
