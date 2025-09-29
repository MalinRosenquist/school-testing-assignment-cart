import type { ICartItem } from "../types/ICartItem";
import type { ICustomer } from "../types/ICustomer";
import { validateCustomer } from "./validateCustomer";

export function placeOrder(cart: ICartItem[], customer: ICustomer) {
  if (cart.length === 0) {
    throw new Error("Cart is empty");
  }

  validateCustomer(customer);

  return {
    success: true,
    order: {
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      customer,
    },
  };
}
