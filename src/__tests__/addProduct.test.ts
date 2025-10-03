import { addProduct } from "../cart/addProduct";
import { describe, test, expect } from "vitest";
import type { ICartItem } from "../types/ICartItem";

describe("addProduct", () => {
  test("add product to empty cart", () => {
    const cart: ICartItem[] = [];
    const newProduct: ICartItem = { productId: 8, name: "Termos", price: 65, quantity: 1 };

    const result = addProduct(cart, newProduct);

    expect(result.length).toBe(1);
  });

  test("add product non-empty cart", () => {
    const cart = [{ productId: 3, name: "Handduk", price: 100, quantity: 1 }];
    const newProduct: ICartItem = { productId: 2, name: "Nalle", price: 125, quantity: 1 };

    const result = addProduct(cart, newProduct);

    expect(result).toHaveLength(2);
  });

  test("increase quantity for existing product in cart", () => {
    const cart = [
      { productId: 1, name: "Godispåse", price: 25, quantity: 1 },
      { productId: 5, name: "Tomater", price: 30, quantity: 1 },
    ];

    const newProduct: ICartItem = { productId: 1, name: "Godispåse", price: 25, quantity: 1 };

    const result = addProduct(cart, newProduct);

    expect(result[0].quantity).toBe(2);
    expect(result[1].quantity).toBe(1);
  });

  test("remove product when quantity is 0 och lower", () => {
    const cart: ICartItem[] = [{ productId: 5, name: "Tomater", price: 30, quantity: 1 }];
    const newProduct: ICartItem = { productId: 5, name: "Tomater", price: 30, quantity: -2 };

    const result = addProduct(cart, newProduct);

    expect(result).toHaveLength(0);
  });

  test("verify product has correct details when added to empty cart", () => {
    const cart: ICartItem[] = [];
    const newProduct: ICartItem = { productId: 5, name: "Tomater", price: 30, quantity: 1 };

    const result = addProduct(cart, newProduct);

    expect(result[0]).toEqual({ productId: 5, name: "Tomater", price: 30, quantity: 1 });
  });

  test("verify second product added to cart has correct details", () => {
    const cart = [{ productId: 1, name: "Godispåse", price: 25, quantity: 1 }];

    const newProduct: ICartItem = { productId: 5, name: "Tomater", price: 30, quantity: 1 };

    const result = addProduct(cart, newProduct);

    expect(result[0]).toEqual({ productId: 1, name: "Godispåse", price: 25, quantity: 1 });
    expect(result[1]).toEqual({ productId: 5, name: "Tomater", price: 30, quantity: 1 });
  });
});
