import { loadLocalCart, saveLocalCart } from "../cart/cartStorage";
import { describe, test, expect, beforeEach } from "vitest";
import type { ICartItem } from "../types/ICartItem";

describe("cartStorage", () => {
  const mockCart: ICartItem[] = [
    { productId: 3, name: "Handduk", price: 100, quantity: 1 },
    { productId: 8, name: "Termos", price: 65, quantity: 1 },
  ];

  // Resets localstorage before each test
  beforeEach(() => {
    localStorage.clear();
  });

  test("save cart to local storage successfully", () => {
    saveLocalCart(mockCart);

    const result = localStorage.getItem("shoppingCart");

    expect(result).toBe(JSON.stringify(mockCart));
  });

  test("load cart from local storage", () => {
    localStorage.setItem("shoppingCart", JSON.stringify(mockCart));

    const result = loadLocalCart();

    expect(result).toEqual(mockCart);
  });

  test("load emtyp cart if nothing is saved in localStorage", () => {
    localStorage.removeItem("shoppingCart");
    const result = loadLocalCart();
    console.log(result);
    expect(result).toEqual([]);
  });

  // Could not save to local storage

  // Could not fetch from local storage
});
