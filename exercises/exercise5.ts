import { logError } from "./logger.js"



type OrderId = string & { readonly __brand: unique symbol }

function createOrderId(raw: string): OrderId {
	if (!/^ORD-\d{5,}$/.test(raw)) {
		throw new Error("OrderId must match format ORD-XXXXX")
	}
	return raw as OrderId
}


class Order {
	constructor(
		public readonly orderId: OrderId,
		public readonly customerName: string,
		public readonly total: number
	) {}
}



class OrderRepository {
	private orders = new Map<OrderId, Order>()

	add(order: Order): void {
		if (this.orders.has(order.orderId)) {
			throw new Error("Duplicate OrderId detected")
		}
		this.orders.set(order.orderId, order)
	}

	getAll(): Order[] {
		return Array.from(this.orders.values())
	}
}



export function exercise5_IdentityCrisis() {
	const repository = new OrderRepository()

	
	const order1 = new Order(
		createOrderId("ORD-12345"),
		"Alice",
		25
	)

	const order2 = new Order(
		createOrderId("ORD-67890"),
		"Bob",
		30
	)

	repository.add(order1)
	repository.add(order2)

	console.log("Exercise 5 passed:", repository.getAll())
}
