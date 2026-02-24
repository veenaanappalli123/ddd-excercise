import { logError } from "./logger.js"


type Currency = "USD" | "EUR" | "GBP"

class Money {
	private constructor(
		private readonly cents: number,
		public readonly currency: Currency,
	) {}

	static fromDollars(amount: number, currency: Currency): Money {
		if (amount < 0) {
			throw new Error("Money amount cannot be negative")
		}
		return new Money(Math.round(amount * 100), currency)
	}

	static fromCents(cents: number, currency: Currency): Money {
		if (!Number.isInteger(cents) || cents < 0) {
			throw new Error("Cents must be a non-negative integer")
		}
		return new Money(cents, currency)
	}

	add(other: Money): Money {
		if (this.currency !== other.currency) {
			throw new Error("Cannot add different currencies")
		}
		return new Money(this.cents + other.cents, this.currency)
	}

	format(): string {
		return `${this.currency} ${(this.cents / 100).toFixed(2)}`
	}
}



export function exercise7_CurrencyConfusion() {
	const burger = {
		name: "Burger",
		price: Money.fromDollars(12.5, "USD"),
	}

	const pizza = {
		name: "Pizza",
		price: Money.fromDollars(18.5, "USD"),
	}

	const total = burger.price.add(pizza.price)

	console.log("Exercise 7 passed:", total.format())
}
