import { logError } from "./logger.js"



class Table {
	private _currentGuests: number

	private constructor(
		public readonly tableNumber: number,
		public readonly capacity: number,
		initialGuests: number
	) {
		this._currentGuests = initialGuests
	}

	static create(tableNumber: number, capacity: number): Table {
		if (capacity <= 0) {
			throw new Error("Capacity must be positive")
		}
		return new Table(tableNumber, capacity, 0)
	}

	get currentGuests(): number {
		return this._currentGuests
	}

	seatGuests(count: number): void {
		if (!Number.isInteger(count) || count <= 0) {
			throw new Error("Guest count must be positive integer")
		}

		if (this._currentGuests + count > this.capacity) {
			throw new Error("Exceeds table capacity")
		}

		this._currentGuests += count
	}

	clearTable(): void {
		this._currentGuests = 0
	}
}



export function exercise4_BusinessRuleViolation() {
	
	const table = Table.create(5, 4)

	
	table.seatGuests(3)

	console.log("Exercise 4 passed:", {
		tableNumber: table.tableNumber,
		capacity: table.capacity,
		currentGuests: table.currentGuests,
	})
}
