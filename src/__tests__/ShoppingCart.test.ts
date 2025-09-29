import { ShoppingCart } from "../cart/ShoppingCart";
import { describe, test, expect } from "vitest";

describe("ShoppingCart", () => {
  test("add product to cart and updates total with addProduct", () => {
    const cart = new ShoppingCart();
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });

    expect(cart.cart.length).toBe(1);
    expect(cart.cart[0]).toEqual({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    expect(cart.cartTotalInclTax).toBe(100);
    expect(cart.cartTotalExclTax).toBe(80);
    expect(cart.cartTax).toBe(20);
  });

  test("add more than one product to cart and updates total with addPRoduct", () => {
    const cart = new ShoppingCart();
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    cart.addProduct({ productId: 2, name: "Nalle", price: 200, quantity: 1 });

    expect(cart.cart.length).toBe(2);
    expect(cart.cart[1]).toEqual({ productId: 2, name: "Nalle", price: 200, quantity: 1 });
    expect(cart.cartTotalInclTax).toBe(300);
    expect(cart.cartTotalExclTax).toBe(240);
    expect(cart.cartTax).toBe(60);
  });

  test("after removeProduct cart.length should be 1", () => {
    const cart = new ShoppingCart();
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
    const cart = new ShoppingCart();
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });

    expect(cart.cart.length).toBe(1);
    expect(cart.cart[0]).toEqual({ productId: 1, name: "Godispåse", price: 100, quantity: 2 });
    expect(cart.cartTotalInclTax).toBe(200);
    expect(cart.cartTotalExclTax).toBe(160);
    expect(cart.cartTax).toBe(40);
  });

  test("applyVocher and reduce total", () => {
    const cart = new ShoppingCart();
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    cart.applyVoucher("418_I'm_A_Teapot");

    expect(cart.cart[0].price).toEqual(75);
    expect(cart.cartTotalInclTax).toBe(75);
    expect(cart.cartTotalExclTax).toBe(60);
    expect(cart.cartTax).toBe(15);
  });

  test("empty cart and remove voucher with clearCart", () => {
    const cart = new ShoppingCart();
    cart.addProduct({ productId: 1, name: "Godispåse", price: 100, quantity: 1 });
    cart.applyVoucher("418_I'm_A_Teapot");
    cart.clearCart();

    expect(cart.cart.length).toBe(0);
    expect(cart.appliedVoucherCode).toBe(null);
    expect(cart.cartTotalInclTax).toBe(0);
    expect(cart.cartTotalExclTax).toBe(0);
    expect(cart.cartTax).toBe(0);
  });
});

// Testa placeOrder med fel
// Testa placeOrder med tom cart
// Testa placeOrder där allt är korrekt
