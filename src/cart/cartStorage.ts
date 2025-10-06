import type { ICartItem } from "../types/ICartItem";

const CART_KEY = "shoppingCart";

export function saveLocalCart(cart: ICartItem[]) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save cart to localStorage", error);
  }
}

export function loadLocalCart(): ICartItem[] {
  try {
    const data = localStorage.getItem(CART_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error("Could not get cart from localStorage", error);
    return [];
  }
}

export function clearLocalCart() {
  saveLocalCart([]);
}
