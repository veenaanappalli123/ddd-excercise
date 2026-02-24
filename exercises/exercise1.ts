import { logError } from "./logger.js";

type Price = number & { readonly __brand: unique symbol };

function createPrice(amount: number): Price {
  if (amount < 0) {
    throw new Error("Price cannot be negative");
  }
  if (amount > 10_000) {
    throw new Error("Price exceeds maximum allowed value");
  }
  return amount as Price;
}

export function exercise1_PrimitivePrice() {
  type MenuItem = {
    name: string;
    price: Price;
    quantity: number;
  };

  const orderItem: MenuItem = {
    name: "Burger",
    price: createPrice(50),
    quantity: 1,
  };

  const total = orderItem.price * orderItem.quantity;

  console.log("Exercise 1 passed:", total);
}
