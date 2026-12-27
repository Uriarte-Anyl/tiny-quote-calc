export type Product = {
  id: number;
  name: string;
  price: number;
  available: boolean;
};

// Example: { 1: 5, 3: 2 } means 5 of product 1 and 2 of product 3
export type Quantities = Record<number, number>;

export type SavedQuote = {
  id: number;
  customerName: string;
  savedAt: string;
  items: string[];
  total: number;
};
