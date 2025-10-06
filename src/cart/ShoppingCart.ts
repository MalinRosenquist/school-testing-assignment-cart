import type { ICartItem } from "../types/ICartItem";
import type { ICustomer } from "../types/ICustomer";
import { addProduct } from "./addProduct";
import { applyVoucher } from "./applyVoucher";
import { clearLocalCart, loadLocalCart, saveLocalCart } from "./cartStorage";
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

  // Initial execution of methods, checks if there are products in localstorage
  // and adds total
  constructor() {
    this.cart = loadLocalCart();
    this.updateTotal();
  }

  updateTotal(): void {
    const total = updateTotal(this.cart);
    this.cartTotalExclTax = total.cartTotalExclTax;
    this.cartTax = total.cartTax;
    this.cartTotalInclTax = total.cartTotalInclTax;
  }

  addProduct(product: ICartItem): void {
    this.cart = addProduct(this.cart, product);
    this.updateTotal();
    saveLocalCart(this.cart);
  }

  removeProduct(product: ICartItem): void {
    this.cart = removeProduct(this.cart, product);
    this.updateTotal();
    saveLocalCart(this.cart);
  }

  applyVoucher(code: string): void {
    if (this.appliedVoucherCode === code) return;

    this.cart = applyVoucher(this.cart, code);
    this.appliedVoucherCode = code;
    this.updateTotal();
    saveLocalCart(this.cart);
  }

  clearCart(): void {
    this.cart = clearCart(this.cart);
    this.appliedVoucherCode = null;
    clearLocalCart();
    this.updateTotal();
  }

  placeOrder(customer: ICustomer) {
    try {
      const result = placeOrder(this.cart, customer);
      if (result.success) {
        this.clearCart();
      }
      return result;
    } catch (error) {
      if (error instanceof Error) {
        return { success: false, error: error.message };
      }
      console.error("Unexpected error:", error);
      return { success: false, error: "An unknown error has occured" };
    }
  }
}
