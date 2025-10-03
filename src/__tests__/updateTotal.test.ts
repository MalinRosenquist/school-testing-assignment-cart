import { updateTotal } from "../cart/updateTotal";
import { describe, test, expect } from "vitest";
import type { ICartItem } from "../types/ICartItem";

describe("updateTotal", () => {
  test("update total when an item is added", () => {
    const cart = [{ productId: 3, name: "Handduk", price: 100, quantity: 1 }];

    const result = updateTotal(cart);

    expect(result).toEqual({ cartTotalExclTax: 80, cartTax: 20, cartTotalInclTax: 100 });
  });

  test("update total when more than one item is added", () => {
    const cart = [
      { productId: 3, name: "Handduk", price: 100, quantity: 1 },
      { productId: 8, name: "Termos", price: 65, quantity: 1 },
    ];

    const result = updateTotal(cart);

    expect(result).toEqual({ cartTotalExclTax: 132, cartTax: 33, cartTotalInclTax: 165 });
  });

  test("update total with higher quantity", () => {
    const cart = [
      { productId: 3, name: "Handduk", price: 100, quantity: 2 },
      { productId: 8, name: "Termos", price: 65, quantity: 4 },
    ];

    const result = updateTotal(cart);
    expect(result).toEqual({ cartTotalExclTax: 368, cartTax: 92, cartTotalInclTax: 460 });
  });

  test("0 in total when quantity is 0", () => {
    const cart = [{ productId: 3, name: "Handduk", price: 100, quantity: 0 }];

    const result = updateTotal(cart);

    expect(result).toEqual({ cartTotalExclTax: 0, cartTax: 0, cartTotalInclTax: 0 });
  });

  test("0 in total when cart is empty", () => {
    const cart: ICartItem[] = [];

    const result = updateTotal(cart);

    expect(result).toEqual({ cartTotalExclTax: 0, cartTax: 0, cartTotalInclTax: 0 });
  });

  test("allow only two decimals", () => {
    const cart = [
      { productId: 3, name: "Handduk", price: 65.99, quantity: 1 },
      { productId: 8, name: "Termos", price: 47.157, quantity: 1 },
    ];

    const result = updateTotal(cart);

    expect(result).toEqual({ cartTotalExclTax: 90.52, cartTax: 22.63, cartTotalInclTax: 113.15 });
  });
});
