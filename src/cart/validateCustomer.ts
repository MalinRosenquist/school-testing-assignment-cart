import type { ICustomer } from "../types/ICustomer";

export function validateCustomer(customer: ICustomer) {
  if (!customer) {
    throw new Error("Customer data is missing");
  }

  const nameRegex = /^[a-zåäö\- ]+$/;
  const emailRegex = /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,6}$/;
  const phoneRegex = /^(\+46|0)[0-9]{7,9}$/;
  const addressRegex = /^[a-z0-9åäö .\-]+$/;
  const postalCodeRegex = /^[0-9]{3}\s?[0-9]{2}$/;
  const cityRegex = /^[a-zåäö\- ]+$/;

  const firstName = customer.firstName.toLowerCase();
  const lastName = customer.lastName.toLowerCase();
  const email = customer.email.toLowerCase();
  const phoneNumber = customer.phoneNumber.toLowerCase();
  const address = customer.address.toLowerCase();
  const postalCode = customer.postalCode.toLowerCase();
  const city = customer.city.toLowerCase();

  if (!nameRegex.test(firstName)) throw new Error("Invalid first name");
  if (!nameRegex.test(lastName)) throw new Error("Invalid last name");
  if (email.includes(" ") || email.includes("..")) {
    throw new Error("Invalid email");
  }
  if (!emailRegex.test(email)) throw new Error("Invalid email");
  if (!phoneRegex.test(phoneNumber)) throw new Error("Invalid phone number");
  if (!addressRegex.test(address)) throw new Error("Invalid address");
  if (!postalCodeRegex.test(postalCode)) throw new Error("Invalid postal code");
  if (!cityRegex.test(city)) throw new Error("Invalid city");

  return true;
}
