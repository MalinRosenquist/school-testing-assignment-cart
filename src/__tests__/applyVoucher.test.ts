import { applyVoucher } from "../cart/applyVoucher";
import { describe, test, expect } from "vitest";

describe("applyVoucher", () => {
  test("applies discount if code is correct", () => {
    const cart = [
      { productId: 1, name: "Godispåse", price: 100, quantity: 1 },
      { productId: 2, name: "Nalle", price: 200, quantity: 1 },
    ];

    const result = applyVoucher(cart, "418_I'm_A_Teapot");

    expect(result[0].price).toBe(75);
    expect(result[1].price).toBe(150);
  });

  test("cart remains unchanged with invalid code", () => {
    const cart = [{ productId: 1, name: "Godispåse", price: 100, quantity: 1 }];

    const result = applyVoucher(cart, "418_I'm_A_Tablespoon");

    expect(result[0].price).toBe(100);
  });

  test("price does not go below 0", () => {
    const cart = [{ productId: 1, name: "Godispåse", price: -5, quantity: 1 }];

    const result = applyVoucher(cart, "418_I'm_A_Teapot");
    console.log(result);
    expect(result[0].price).toBeGreaterThanOrEqual(0);
  });
});
