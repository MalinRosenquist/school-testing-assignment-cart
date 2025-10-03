import { saveLocalCart } from "../cart/cartStorage";
import { describe, test, expect, beforeEach } from "vitest";
import type { ICartItem } from "../types/ICartItem";

// VÄNTA PÅ NÄSTA LEKTION

describe("cartStorage", () => {
  const mockCart: ICartItem[] = [
    { productId: 3, name: "Handduk", price: 100, quantity: 1 },
    { productId: 8, name: "Termos", price: 65, quantity: 1 },
  ];

  // Resets localstorage before each test
  beforeEach(() => {
    localStorage.clear();
  });

  test("save cart to local storage", () => {
    saveLocalCart(mockCart);

    const result = localStorage.getItem("shoppingCart");
    console.log(result);
    expect(result).toBe(JSON.stringify(mockCart));
  });

  // Fetch cart from local storage

  // Could not save to local storage

  // Could not fetch from local storage
});
