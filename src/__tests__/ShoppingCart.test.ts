import { placeOrder } from "../cart/placeOrder";
import { ShoppingCart } from "../cart/ShoppingCart";
import { describe, test, expect, beforeEach, vi } from "vitest";
import * as placeOrderFn from "../cart/placeOrder";

describe("ShoppingCart", () => {
  let cart: ShoppingCart;

  beforeEach(() => {
    localStorage.clear();
    cart = new ShoppingCart();
  });

  test("check if cart is empty", () => {
    expect(cart.cart.length).toBe(0);
  });

  test("add product to cart and updates total with addProduct", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });

    expect(cart.cart.length).toBe(1);
    expect(cart.cart[0]).toEqual({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    expect(cart.cartTotalInclTax).toBe(100);
    expect(cart.cartTotalExclTax).toBe(80);
    expect(cart.cartTax).toBe(20);
  });

  test("add more than one product to cart and updates total with addPRoduct", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    cart.addProduct({ productId: 2, name: "Nalle", price: 200, quantity: 1 });

    expect(cart.cart.length).toBe(2);
    expect(cart.cart[1]).toEqual({ productId: 2, name: "Nalle", price: 200, quantity: 1 });
    expect(cart.cartTotalInclTax).toBe(300);
    expect(cart.cartTotalExclTax).toBe(240);
    expect(cart.cartTax).toBe(60);
  });

  test("after removeProduct cart.length should be 1", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    cart.addProduct({ productId: 2, name: "Nalle", price: 200, quantity: 1 });
    cart.removeProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });

    expect(cart.cart.length).toBe(1);
    expect(cart.cart[0]).toEqual({ productId: 2, name: "Nalle", price: 200, quantity: 1 });
    expect(cart.cartTotalInclTax).toBe(200);
    expect(cart.cartTotalExclTax).toBe(160);
    expect(cart.cartTax).toBe(40);
  });

  test("increase quantity when product added to cart more than once", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });

    expect(cart.cart.length).toBe(1);
    expect(cart.cart[0]).toEqual({ productId: 1, name: "Godispåse", price: 100, quantity: 2 });
    expect(cart.cartTotalInclTax).toBe(200);
    expect(cart.cartTotalExclTax).toBe(160);
    expect(cart.cartTax).toBe(40);
  });

  test("decrease quantity with negative numbers", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 3 });
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: -2 });

    expect(cart.cart.length).toBe(1);
    expect(cart.cart[0].quantity).toBe(1);
  });

  test("removes product when quantity is 0 och negative", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: -3 });
    cart.addProduct({ productId: 2, name: "Nalle", price: 200, quantity: 0 });

    expect(cart.cart.length).toBe(0);
  });

  test("product quantity adds up to total quantity", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 3 });
    cart.addProduct({ productId: 2, name: "Nalle", price: 200, quantity: 2 });

    const totalQuantity = cart.cart.reduce((sum, item) => sum + item.quantity, 0);

    expect(cart.cart.length).toBe(2);
    expect(totalQuantity).toBe(5);
  });

  test("applyVocher and reduce total", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    cart.applyVoucher("418_I'm_A_Teapot");

    expect(cart.cart[0].price).toEqual(75);
    expect(cart.cartTotalInclTax).toBe(75);
    expect(cart.cartTotalExclTax).toBe(60);
    expect(cart.cartTax).toBe(15);
  });

  test("not accept the same voucher code twice", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });

    cart.applyVoucher("418_I'm_A_Teapot");
    const priceAfterFirstTry = cart.cart[0].price;

    cart.applyVoucher("418_I'm_A_Teapot");
    const priceAfterSecondTry = cart.cart[0].price;

    expect(priceAfterFirstTry).toBe(75);
    expect(priceAfterSecondTry).toBe(75);
  });

  test("empty cart and remove voucher with clearCart", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    cart.applyVoucher("418_I'm_A_Teapot");
    cart.clearCart();

    expect(cart.cart.length).toBe(0);
    expect(cart.appliedVoucherCode).toBe(null);
    expect(cart.cartTotalInclTax).toBe(0);
    expect(cart.cartTotalExclTax).toBe(0);
    expect(cart.cartTax).toBe(0);
  });

  test("invalid customer info", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    const notValidCustomer = {
      firstName: "Ann@",
      lastName: "Svensson",
      email: "anna@example.com",
      phoneNumber: "070123456",
      address: "Lillgtan 2",
      postalCode: "12345",
      city: "Ystad",
    };

    const result = cart.placeOrder(notValidCustomer);

    expect(result.success).toBe(false);
    expect(result).toMatchObject({ success: false, error: "Invalid first name" });
  });

  test("place order with empty cart", () => {
    const validCustomer = {
      firstName: "Anna",
      lastName: "Svensson",
      email: "anna@example.com",
      phoneNumber: "070123456",
      address: "Lillgtan 2",
      postalCode: "12345",
      city: "Ystad",
    };

    const result = cart.placeOrder(validCustomer);

    expect(cart.cart.length).toBe(0);
    expect(result).toMatchObject({ success: false, error: "Cart is empty" });
  });

  test("valid customer info", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    const validCustomer = {
      firstName: "Anna",
      lastName: "Svensson",
      email: "anna@example.com",
      phoneNumber: "070123456",
      address: "Lillgtan 2",
      postalCode: "12345",
      city: "Ystad",
    };

    const result = cart.placeOrder(validCustomer);

    expect(result.success).toBe(true);
  });

  test("throws error if customer is unvalid", () => {
    const cart = [{ productId: 3, name: "Handduk", price: 100, quantity: 1 }];

    expect(() => placeOrder(cart, undefined as any)).toThrow("Customer data is missing");
  });

  test("placeOrder returns unknown error for unexpected error types", () => {
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });

    vi.spyOn(placeOrderFn, "placeOrder").mockImplementation(() => {
      throw "Unexpected string error";
    });

    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const result = cart.placeOrder({} as any);

    expect(consoleErrorSpy).toHaveBeenCalledWith("Unexpected error:", "Unexpected string error");
    expect(result).toEqual({ success: false, error: "An unknown error has occured" });

    consoleErrorSpy.mockRestore();
  });
});
