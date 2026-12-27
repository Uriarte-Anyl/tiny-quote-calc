import type { Product } from "../types";

export type AvailabilityFilter = "all" | "available" | "unavailable";
export type SortOrder = "default" | "lowToHigh" | "highToLow";

export function getVisibleProducts(
  products: Product[],
  filter: AvailabilityFilter,
  sortOrder: SortOrder,
) {
  const visibleProducts: Product[] = [];

  for (const product of products) {
    const showAll = filter === "all";
    const showAvailable = filter === "available" && product.available;
    const showUnavailable = filter === "unavailable" && !product.available;

    if (showAll || showAvailable || showUnavailable) {
      visibleProducts.push(product);
    }
  }

  // sort compares two prices at a time to decide which goes first
  if (sortOrder === "lowToHigh") {
    visibleProducts.sort((first, second) => first.price - second.price);
  } else if (sortOrder === "highToLow") {
    visibleProducts.sort((first, second) => second.price - first.price);
  }

  return visibleProducts;
}
