import type { ICartItem } from "../types/ICartItem";

export function applyVoucher(cart: ICartItem[], code: string) {
  if (code === "418_I'm_A_Teapot") {
    return cart.map((item) => ({ ...item, price: Math.max(0, item.price * 0.75) }));
  } else {
    return cart;
  }
}
