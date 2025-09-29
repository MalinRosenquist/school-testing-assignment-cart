import { placeOrder } from "../cart/placeOrder";
import { describe, test, expect } from "vitest";

describe("placeOrder", () => {
  test("throws error if cart is empty", () => {
    const customer = {
      firstName: "Erik",
      lastName: "Svensson",
      email: "erik.svensson@example.com",
      phoneNumber: "0701234567",
      address: "Storgatan 5",
      postalCode: "123 45",
      city: "Göteborg",
    };

    expect(() => placeOrder([], customer)).toThrow("Cart is empty");
  });

  test("throws error if customer info is invalid", () => {
    const customer = {
      firstName: "Erik",
      lastName: "Svensson",
      email: "erik.svensson@example.com",
      phoneNumber: "0701234567",
      address: "Storgatan 5",
      postalCode: "123 45",
      city: "Göt3borg",
    };

    const cart = [
      { productId: 1, name: "Godispåse", price: 100, quantity: 1 },
      { productId: 2, name: "Nalle", price: 200, quantity: 1 },
    ];

    expect(() => placeOrder(cart, customer)).toThrow("Invalid city");
  });

  test("places order when cart and customer is valid", () => {
    const customer = {
      firstName: "Erik",
      lastName: "Svensson",
      email: "erik.svensson@example.com",
      phoneNumber: "0701234567",
      address: "Storgatan 5",
      postalCode: "123 45",
      city: "Göteborg",
    };

    const cart = [
      { productId: 1, name: "Godispåse", price: 100, quantity: 1 },
      { productId: 2, name: "Nalle", price: 200, quantity: 1 },
    ];

    const result = placeOrder(cart, customer);

    expect(result.success).toBe(true);
    expect(result.order.items.length).toBe(2);
    expect(result.order.total).toBe(300);
  });
});
