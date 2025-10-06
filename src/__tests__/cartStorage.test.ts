import { clearLocalCart, loadLocalCart, saveLocalCart } from "../cart/cartStorage";
import { describe, test, expect, beforeEach, vi, afterAll } from "vitest";
import type { ICartItem } from "../types/ICartItem";

const CART_KEY = "shoppingCart";

describe("cartStorage", () => {
  const mockCart: ICartItem[] = [
    { productId: 3, name: "Handduk", price: 100, quantity: 1 },
    { productId: 8, name: "Termos", price: 65, quantity: 1 },
  ];

  const getItemSpy = vi.spyOn(Storage.prototype, "getItem");
  const setItemSpy = vi.spyOn(Storage.prototype, "setItem");
  const consoleErrorSpy = vi.spyOn(console, "error");

  // Resets localstorage & spy before each test
  beforeEach(() => {
    localStorage.clear();
    getItemSpy.mockClear();
    setItemSpy.mockClear();
    consoleErrorSpy.mockClear();
  });

  // Restores spy before each test
  afterAll(() => {
    getItemSpy.mockRestore();
    setItemSpy.mockRestore();
    consoleErrorSpy.mockRestore();
  });

  test("save cart to local storage successfully", () => {
    saveLocalCart(mockCart);

    const result = localStorage.getItem(CART_KEY);

    expect(result).toBe(JSON.stringify(mockCart));
    expect(setItemSpy).toHaveBeenCalledWith(CART_KEY, JSON.stringify(mockCart));
  });

  test("load cart from local storage", () => {
    localStorage.setItem(CART_KEY, JSON.stringify(mockCart));

    const result = loadLocalCart();

    expect(result).toEqual(mockCart);
    expect(getItemSpy).toHaveBeenCalledWith(CART_KEY);
  });

  test("load empty cart if nothing is saved in localStorage", () => {
    localStorage.removeItem(CART_KEY);

    const result = loadLocalCart();

    expect(result).toEqual([]);
    expect(getItemSpy).toHaveBeenCalledWith(CART_KEY);
  });

  test("clear items from cart in localStorage", () => {
    localStorage.setItem(CART_KEY, JSON.stringify(mockCart));

    clearLocalCart();
    const result = localStorage.getItem(CART_KEY);

    expect(result).toEqual(JSON.stringify([]));
    expect(setItemSpy).toHaveBeenCalledWith(CART_KEY, JSON.stringify([]));
  });

  test("logs error if could not save cart to localStorage", () => {
    const mockError = new Error("localStorage is full");

    setItemSpy.mockImplementation(() => {
      throw mockError;
    });

    const result = saveLocalCart(mockCart);

    expect(result).toBe(undefined);
    expect(consoleErrorSpy).toHaveBeenCalledWith("Could not save cart to localStorage", mockError);
  });

  test("logs error if could get cart from localStorage", () => {
    const mockError = new Error("localStorage is broken");

    getItemSpy.mockImplementation(() => {
      throw mockError;
    });

    const result = loadLocalCart();

    expect(result).toEqual([]);
    expect(consoleErrorSpy).toHaveBeenCalledWith("Could not get cart from localStorage", mockError);
  });
});
