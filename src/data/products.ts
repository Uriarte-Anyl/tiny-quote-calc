import type { Product } from "../types";

export const products: Product[] = [
  { id: 1, name: "GeForce RTX 5090", price: 1999, available: true },
  { id: 2, name: "GeForce RTX 5080", price: 999, available: true },
  { id: 3, name: "GeForce RTX 5070 Ti", price: 749, available: true },
  { id: 4, name: "GeForce RTX 5070", price: 549, available: true },
  { id: 5, name: "GeForce RTX 5060 Ti", price: 379, available: false },
  { id: 6, name: "GeForce RTX 5060", price: 299, available: true },
  { id: 7, name: "GeForce RTX 5050", price: 249, available: true },
  {
    id: 8,
    name: "Jetson Orin Nano Super Developer Kit",
    price: 249,
    available: true,
  },
  { id: 9, name: "DGX Spark", price: 3999, available: true },
  { id: 10, name: "SHIELD TV Pro", price: 199.99, available: false },
];
