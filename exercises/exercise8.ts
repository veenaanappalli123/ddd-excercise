import { logError } from "./logger.js"


type Email = string & { readonly __brand: unique symbol }

function parseEmail(raw: string): Email {
	const trimmed = raw.trim()

	if (trimmed.length === 0) {
		throw new Error("Email cannot be empty")
	}

	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
		throw new Error(`Invalid email format: "${raw}"`)
	}

	return trimmed.toLowerCase() as Email
}



export function exercise8_EmailValidation() {
	type Customer = {
		name: string
		email: Email
	}

	const customers: Customer[] = [
		{ name: "Alice", email: parseEmail("alice@example.com") },
		
	]

	console.log("Exercise 8 passed:", customers)
}
