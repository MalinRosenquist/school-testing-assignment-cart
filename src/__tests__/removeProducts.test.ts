import { removeProduct } from "../cart/removeProduct";
import { describe, test, expect } from "vitest";
import type { ICartItem } from "../types/ICartItem";

describe("removeProducts", () => {
  test("correct product is removed", () => {
    const cart = [
      { productId: 3, name: "Handduk", price: 100, quantity: 1 },
      { productId: 8, name: "Termos", price: 65, quantity: 1 },
    ];
    const productToRemove: ICartItem = { productId: 3, name: "Handduk", price: 100, quantity: 1 };

    const result = removeProduct(cart, productToRemove);

    expect(result.length).toBe(1);
    expect(result.find((item) => item.productId === 3)).toBe(undefined);
  });

  test("empty cart when last product is removed", () => {
    const cart = [{ productId: 3, name: "Handduk", price: 100, quantity: 1 }];
    const productToRemove: ICartItem = { productId: 3, name: "Handduk", price: 100, quantity: 1 };

    const result = removeProduct(cart, productToRemove);

    expect(result.length).toBe(0);
  });

  test("decrease quantity when removing less than existing quantity", () => {
    const cart = [{ productId: 1, name: "Godispåse", price: 25, quantity: 3 }];
    const productToRemove: ICartItem = { productId: 1, name: "Godispåse", price: 25, quantity: 2 };

    const result = removeProduct(cart, productToRemove);

    expect(result[0].quantity).toBe(1);
  });

  test("removing product not in cart", () => {
    const cart = [{ productId: 1, name: "Godispåse", price: 25, quantity: 3 }];
    const productToRemove: ICartItem = { productId: 3, name: "Handduk", price: 100, quantity: 1 };

    const result = removeProduct(cart, productToRemove);

    expect(result).toBe(cart);
  });

  test("removing product with entered quantity below 0", () => {
    const cart = [{ productId: 1, name: "Godispåse", price: 25, quantity: 2 }];
    const productToRemove: ICartItem = { productId: 1, name: "Godispåse", price: 25, quantity: -3 };

    const result = removeProduct(cart, productToRemove);

    expect(result.length).toBe(0);
  });

  test("removing product with negative quantity", () => {
    const cart = [{ productId: 1, name: "Godispåse", price: 25, quantity: 2 }];
    const productToRemove: ICartItem = { productId: 1, name: "Godispåse", price: 25, quantity: -3 };

    const result = removeProduct(cart, productToRemove);

    expect(result.length).toBe(0);
  });

  test("removing product with quantity 0", () => {
    const cart = [{ productId: 1, name: "Godispåse", price: 25, quantity: 1 }];
    const productToRemove: ICartItem = { productId: 1, name: "Godispåse", price: 25, quantity: 0 };

    const result = removeProduct(cart, productToRemove);

    expect(result.length).toBe(0);
  });
});
