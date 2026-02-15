const UUID_PATTERN =
	/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUUID(value: string): boolean {
	return typeof value === "string" && UUID_PATTERN.test(value.trim());
}

export function isValidInteger(value: string): boolean {
	if (!value || value.trim() === "") return false;
	const num = Number(value);
	return !isNaN(num) && Number.isInteger(num) && Number.isFinite(num);
}
