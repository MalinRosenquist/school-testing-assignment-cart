import { clearCart } from "../cart/clearCart";
import { describe, test, expect } from "vitest";

describe("clearCart", () => {
  test("removes all products from cart", () => {
    const cart = [
      { productId: 3, name: "Handduk", price: 100, quantity: 1 },
      { productId: 8, name: "Termos", price: 65, quantity: 1 },
    ];

    const result = clearCart(cart);

    expect(result.length).toBe(0);
  });
});
