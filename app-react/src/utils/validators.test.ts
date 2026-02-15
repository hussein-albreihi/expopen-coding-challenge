import { describe, expect, it } from "vitest";
import { isValidInteger, isValidUUID } from "./validators";

describe("validators", () => {
	describe("isValidUUID", () => {
		it("should return true for valid UUID v4", () => {
			expect(isValidUUID("550e8400-e29b-41d4-a716-446655440000")).toBe(true);
			expect(isValidUUID("0afd02d3-6c59-46e7-b7bc-893c5e0b7ac2")).toBe(true);
			expect(isValidUUID("5ae0ef78-e902-4c40-9f53-8cf910587312")).toBe(true);
		});

		it("should return false for invalid UUID format", () => {
			expect(isValidUUID("123")).toBe(false);
			expect(isValidUUID("not-a-uuid")).toBe(false);
			expect(isValidUUID("550e8400-e29b-41d4-a716")).toBe(false);
			expect(isValidUUID("550e8400-e29b-41d4-a716-446655440000-extra")).toBe(false);
		});

		it("should return false for empty string", () => {
			expect(isValidUUID("")).toBe(false);
		});

		it("should handle whitespace", () => {
			expect(isValidUUID("  550e8400-e29b-41d4-a716-446655440000  ")).toBe(true);
		});

		it("should return false for non-string values", () => {
			expect(isValidUUID(123 as any)).toBe(false);
			expect(isValidUUID(null as any)).toBe(false);
			expect(isValidUUID(undefined as any)).toBe(false);
		});
	});

	describe("isValidInteger", () => {
		it("should return true for valid integer strings", () => {
			expect(isValidInteger("0")).toBe(true);
			expect(isValidInteger("123")).toBe(true);
			expect(isValidInteger("-456")).toBe(true);
			expect(isValidInteger("7")).toBe(true);
		});

		it("should return false for non-integer numbers", () => {
			expect(isValidInteger("3.14")).toBe(false);
			expect(isValidInteger("1.5")).toBe(false);
		});

		it("should return false for invalid strings", () => {
			expect(isValidInteger("abc")).toBe(false);
			expect(isValidInteger("12abc")).toBe(false);
			expect(isValidInteger("")).toBe(false);
			expect(isValidInteger("  ")).toBe(false);
		});

		it("should return false for special number values", () => {
			expect(isValidInteger("NaN")).toBe(false);
			expect(isValidInteger("Infinity")).toBe(false);
			expect(isValidInteger("-Infinity")).toBe(false);
		});

		it("should handle whitespace", () => {
			expect(isValidInteger("  123  ")).toBe(true);
			expect(isValidInteger("  -456  ")).toBe(true);
		});
	});
});
