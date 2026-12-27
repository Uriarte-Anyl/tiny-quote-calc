import type { Product, Quantities } from "../types";

export const discountMinimumUnits = 100;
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

export function calculateDiscount(subtotal: number, itemCount: number) {
  if (itemCount >= discountMinimumUnits) {
    return subtotal * discountRate;
  }

  return 0;
}

export function formatMoney(amount: number) {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export const maxQuantity = 10000;

// Keeps a quantity as a whole number from 0 to 10,000
export function limitQuantity(quantity: number) {
  if (quantity < 0) {
    return 0;
  }

  if (quantity > maxQuantity) {
    return maxQuantity;
  }

  return Math.floor(quantity);
}
