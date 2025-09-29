import type { ICartItem } from "../types/ICartItem";

export function updateTotal(cart: ICartItem[]) {
  let cartTotalInclTax = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let cartTax = cartTotalInclTax * 0.2;
  let cartTotalExclTax = cartTotalInclTax - cartTax;

  if (cart.length === 0) {
    cartTotalExclTax = 0;
    cartTax = 0;
    cartTotalInclTax = 0;
  }

  return {
    cartTotalExclTax,
    cartTax,
    cartTotalInclTax,
  };
}
