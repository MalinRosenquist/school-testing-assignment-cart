import { describe, test, expect } from "vitest";
import { validateCustomer } from "../cart/validateCustomer";

describe("validateCustomer", () => {
  const validCustomer = {
    firstName: "Anna",
    lastName: "Svensson",
    email: "anna@example.com",
    phoneNumber: "0701234567",
    address: "Lillgatan 2",
    postalCode: "12345",
    city: "Ystad",
  };

  test("validate customer", () => {
    expect(validateCustomer(validCustomer)).toBe(true);
  });

  test("rejects invalid first name", () => {
    expect(() => validateCustomer({ ...validCustomer, firstName: "O1af" })).toThrow("Invalid first name");
  });

  test("rejects invalid last name", () => {
    expect(() => validateCustomer({ ...validCustomer, lastName: "Rostig!" })).toThrow("Invalid last name");
  });

  test("rejects invalid email with more than one dot", () => {
    expect(() => validateCustomer({ ...validCustomer, email: "rostiga_olof@example..com" })).toThrow("Invalid email");
  });

  test("rejects invalid email", () => {
    expect(() => validateCustomer({ ...validCustomer, email: "rostiga_olof@.com" })).toThrow("Invalid email");
  });

  test("rejects invalid phone number", () => {
    expect(() => validateCustomer({ ...validCustomer, phoneNumber: "70127567" })).toThrow("Invalid phone number");
  });

  test("rejects invalid address", () => {
    expect(() => validateCustomer({ ...validCustomer, address: "Testgatan #1" })).toThrow("Invalid address");
  });

  test("rejects invalid postal code", () => {
    expect(() => validateCustomer({ ...validCustomer, postalCode: "1245" })).toThrow("Invalid postal code");
  });

  test("rejects invalid city", () => {
    expect(() => validateCustomer({ ...validCustomer, city: "Ängelholm123" })).toThrow("Invalid city");
  });
});
