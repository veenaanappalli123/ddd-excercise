import { logError } from "./logger.js"


type Hour = number & { readonly __brand: unique symbol }

function createHour(h: number): Hour {
	if (!Number.isInteger(h) || h < 0 || h > 23) {
		throw new Error("Hour must be between 0 and 23")
	}
	return h as Hour
}



class OperatingHours {
	private constructor(
		public readonly opens: Hour,
		public readonly closes: Hour,
	) {}

	static create(opens: number, closes: number): OperatingHours {
		return new OperatingHours(
			createHour(opens),
			createHour(closes)
		)
	}

	isOpenAt(hour: Hour): boolean {
	
		if (this.opens <= this.closes) {
			return hour >= this.opens && hour < this.closes
		}


		return hour >= this.opens || hour < this.closes
	}
}



export function exercise6_TemporalLogic() {
	const hours = OperatingHours.create(22, 6)

	const isOpenAt2AM = hours.isOpenAt(createHour(2))

	console.log("Exercise 6 passed:", {
		openAt2AM: isOpenAt2AM,
	})
}
