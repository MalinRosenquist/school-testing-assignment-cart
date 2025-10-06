[![Run tests on push](https://github.com/Medieinstitutet/fed24d-testning-inl1-MalinRosenquist/actions/workflows/run-test.yml/badge.svg)](https://github.com/Medieinstitutet/fed24d-testning-inl1-MalinRosenquist/actions/workflows/run-test.yml)

# ShoppingCart - Unit testing, mocking & automation

## Project Overview

This project focuses on automated unit testing, mocking and automation of test runs during development workflows. It implements a ShoppingCart class with core features like adding/removing products, applying vouchers, placing orders with validation and persisting data between reloads.

## Features & Implementation Notes

- **Add product:** <br>
  Adds a product or increases quantity if already in the cart. Products with zero or negative quantities are removed.

- **Remove product:** <br>
  Decreases quantity or removes product completely if quantity reaches zero or less.

- **Apply voucher:** <br>
  Applies a 25% discount to product prices if the voucher code `"418_I'm_A_Teapot"` is used. Prices are never reduced below zero. The same voucher code cannot be applied multiple times within the same cart instance.

- **Local Storage** <br>
  Cart contents are saved and loaded from localStorage automatically and is cleared when order is successfully placed.

- **Place order:** <br>
  Place an order if the cart is not empty and customer data passes validation checks.

- **Clear cart**: <br>
  Empties the cart and resets voucher.

## Testing

### Mock data strategy

I chose to define most of my mock data directly within each individual test case. This descision was based on the fact that each test has different requirements - for example: empty cart, negative quantities and different validations. I found that keeping the mock data isolated makes the tests easier to read and understand.

### Unit testing

The majority of the tests in this project are **unit tests** focused on individual functions and small pieces of logic. These tests ensure that each function behaves correctly in isolation, covering edge cases, input validation and expected outputs.

- Cart is empty on initialization
- Adding products updates cart length and product data correctly
- Removing products adjusts cart length and quantities
- Negative and zero quantities remove products
- Voucher code reduces prices by 25%
- Customer data validation blocks invalid orders
- Prevent placing an order with an empty cart
- Order placement handles unexpected errors gracefully
- Persistence of cart data via localStorage

### Intergration testing

In addition to unit tests, **integration tests** have been implemented for the "ShoppinCart" class. These tests verify that multiple that multiple methods and features work correctly together.

- Adding and removing products from the cart and verifying the cart's content and totals.
- Applying voucher discounts and ensuring prices and totals update correctly.
- Validating customer information during order placement.
- Handling edge cases like invalid customer data or empty carts when placing orders.
- Ensuring that the cart state resets properly after clearing or placing an order.
- Testing error handling and unexpected error scenarios within the order process.

### Test coverage

The image below shows the test coverage report for the project. As you can see, the coverage is currently at **92.34%**, which means the majority of the codebase is covered by automated tests.

Please note that most uncovered lines come from type definition files (.ts files that contain only interfaces). These files do not have executable code and therefore do not require tests.

![Coverage Report](./screenshots/test-coverage.png)

## Automation

Tests run automatically on **GitHub Actions** when code is pushed to the main branch. <br>**Husky** is used to run pre-commit hooks locally, ensuring tests pass and code quality checks before committing.

## Technologies & Tools

- TypeScript
- Vitest
- GitHub Actions
- Husky
- VS Code

## Author

- [Malin Rosenquist](https://www.github.com/malinrosenquist)
