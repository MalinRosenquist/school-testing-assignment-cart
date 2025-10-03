import type { ICartItem } from "../types/ICartItem";

export function updateTotal(cart: ICartItem[]) {
  // Calculate total and tax, allow only two decimals
  let cartTotalInclTax = Number(cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2));
  let cartTax = Number((cartTotalInclTax * 0.2).toFixed(2));
  let cartTotalExclTax = Number((cartTotalInclTax - cartTax).toFixed(2));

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
