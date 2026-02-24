import { logError } from "./logger.js"



type Email = string & { readonly __brand: unique symbol }
type Phone = string & { readonly __brand: unique symbol }
type CustomerName = string & { readonly __brand: unique symbol }

function createEmail(s: string): Email {
	if (!/^[^@]+@[^@]+\.[^@]+$/.test(s)) {
		throw new Error("Invalid email format")
	}
	return s as Email
}

function createPhone(s: string): Phone {
	if (!/^\d[\d\-]{6,}$/.test(s)) {
		throw new Error("Invalid phone format")
	}
	return s as Phone
}

function createCustomerName(s: string): CustomerName {
	const trimmed = s.trim()
	if (trimmed.length === 0) {
		throw new Error("Customer name cannot be empty")
	}
	return trimmed as CustomerName
}


export function exercise3_StringConfusion() {
	type Customer = {
		name: CustomerName
		email: Email
		phone: Phone
	}


	const customer: Customer = {
		name: createCustomerName("John Doe"),
		email: createEmail("john@example.com"),
		phone: createPhone("555-1234567"),
	}

	console.log("Exercise 3 passed:", customer)
}
