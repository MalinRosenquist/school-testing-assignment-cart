import type { ICartItem } from "../types/ICartItem";

export function addProduct(cart: ICartItem[], product: ICartItem) {
  const existingItem = cart.find((item) => item.productId === product.productId);

  if (existingItem) {
    return cart.map((item) => (item.productId === product.productId ? { ...item, quantity: item.quantity + product.quantity } : item));
  } else {
    return [...cart, product];
  }
}
