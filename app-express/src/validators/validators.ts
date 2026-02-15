// UUID v4 regex pattern
const UUID_PATTERN =
	/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUUID(value: string): boolean {
	return typeof value === "string" && UUID_PATTERN.test(value);
}

export function isValidInteger(value: unknown): boolean {
	return (
		typeof value === "number" &&
		Number.isInteger(value) &&
		Number.isFinite(value)
	);
}

export function validateTransactionRequest(body: unknown): {
	valid: boolean;
	errors: string[];
} {
	const errors: string[] = [];

	if (!body || typeof body !== "object") {
		errors.push("Request body must be an object");
		return { valid: false, errors };
	}

	const data = body as Record<string, unknown>;

	if (!data.account_id) {
		errors.push("account_id is required");
	} else if (!isValidUUID(data.account_id as string)) {
		errors.push("account_id must be a valid UUID");
	}

	if (data.amount === undefined || data.amount === null) {
		errors.push("amount is required");
	} else if (!isValidInteger(data.amount)) {
		errors.push("amount must be an integer");
	}

	return {
		valid: errors.length === 0,
		errors,
	};
}
