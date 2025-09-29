import type { ICartItem } from "../types/ICartItem";

export function removeProduct(cart: ICartItem[], product: ICartItem) {
  const existingItem = cart.find((item) => item.productId === product.productId);

  // if id does not match product in cart, return cart unchanged
  if (!existingItem) return cart;

  // if user changes quantity to 0 or lower, remove product from cart
  if (product.quantity <= 0) {
    return cart.filter((item) => item.productId !== product.productId);
  }

  // if quantity is the same or lower in cart, remove item from cart. Else decrease quantity.
  if (existingItem.quantity <= product.quantity) {
    return cart.filter((item) => item.productId !== product.productId);
  } else {
    return cart.map((item) => (item.productId === product.productId ? { ...item, quantity: item.quantity - product.quantity } : item));
  }
}
