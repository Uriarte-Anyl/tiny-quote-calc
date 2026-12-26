import type { SavedQuote } from "../types";

const storageKey = "savedQuotes";

export function loadQuotes(): SavedQuote[] {
  const storedText = sessionStorage.getItem(storageKey);

  if (storedText === null) {
    return [];
  }

  // Storage only holds text, so convert it back into a list
  return JSON.parse(storedText);
}

export function storeQuotes(quotes: SavedQuote[]) {
  sessionStorage.setItem(storageKey, JSON.stringify(quotes));
}
