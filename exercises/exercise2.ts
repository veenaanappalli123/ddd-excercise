import { logError } from "./logger.js"




type Quantity = number & { readonly __brand: unique symbol }

function createQuantity(n: number): Quantity {
	if (!Number.isInteger(n)) {
		throw new Error("Quantity must be a whole number")
	}
	if (n <= 0) {
		throw new Error("Quantity must be positive")
	}
	if (n > 100) {
		throw new Error("Quantity exceeds maximum per order")
	}
	return n as Quantity
}



export function exercise2_PrimitiveQuantity() {
	type Order = {
		itemName: string
		quantity: Quantity 
		pricePerUnit: number
	}

	
	const order: Order = {
		itemName: "Pizza",
		quantity: createQuantity(3),
		pricePerUnit: 15,
	}

	const total = order.quantity * order.pricePerUnit

	console.log("Exercise 2 passed:", total)

	
	const bulkOrder: Order = {
		itemName: "Coffee",
		quantity: createQuantity(10),
		pricePerUnit: 3,
	}

	console.log("Bulk order total:", bulkOrder.quantity * bulkOrder.pricePerUnit)
}
