import type { ICartItem } from "../types/ICartItem";

export function addProduct(cart: ICartItem[], product: ICartItem) {
  const existingItem = cart.find((item) => item.productId === product.productId);

  if (existingItem) {
    const newQuantity = existingItem.quantity + product.quantity;

    if (newQuantity <= 0) {
      return cart.filter((item) => item.productId !== product.productId);
    } else {
      return cart.map((item) => (item.productId === product.productId ? { ...item, quantity: newQuantity } : item));
    }
  } else {
    if (product.quantity > 0) {
      return [...cart, product];
    } else {
      return cart;
    }
  }
}
