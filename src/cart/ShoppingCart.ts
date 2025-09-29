import type { ICartItem } from "../types/ICartItem";
import type { ICustomer } from "../types/ICustomer";
import { addProduct } from "./addProduct";
import { applyVoucher } from "./applyVoucher";
import { clearCart } from "./clearCart";
import { placeOrder } from "./placeOrder";
import { removeProduct } from "./removeProduct";
import { updateTotal } from "./updateTotal";

export class ShoppingCart {
  cart: ICartItem[] = [];
  cartTotalExclTax = 0;
  cartTax = 0;
  cartTotalInclTax = 0;
  appliedVoucherCode: string | null = null;

  constructor() {}

  updateTotal(): void {
    const total = updateTotal(this.cart);
    this.cartTotalExclTax = total.cartTotalExclTax;
    this.cartTax = total.cartTax;
    this.cartTotalInclTax = total.cartTotalInclTax;
  }

  addProduct(product: ICartItem): void {
    this.cart = addProduct(this.cart, product);
    this.updateTotal();
  }

  removeProduct(product: ICartItem): void {
    this.cart = removeProduct(this.cart, product);
    this.updateTotal();
  }

  applyVoucher(code: string): void {
    this.cart = applyVoucher(this.cart, code);
    this.appliedVoucherCode = code;
    this.updateTotal();
  }

  clearCart(): void {
    this.cart = clearCart(this.cart);
    this.appliedVoucherCode = null;
    this.updateTotal();
  }

  placeOrder(customer: ICustomer) {
    try {
      const result = placeOrder(this.cart, customer);
      return result;
    } catch (error) {
      if (error instanceof Error) {
        return { success: false, error: error.message };
      }
      throw error;
    }
  }
}
