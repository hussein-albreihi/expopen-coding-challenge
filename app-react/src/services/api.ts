import type { Account, Transaction, TransactionRequest } from "../types/transaction";

const API_BASE_URL = "http://localhost:8080";

export async function createTransaction(
	request: TransactionRequest,
): Promise<Transaction> {
	const response = await fetch(`${API_BASE_URL}/transactions`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(request),
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({ error: "Failed to create transaction" }));
		throw new Error(error.error || `HTTP ${response.status}`);
	}

	return response.json();
}

export async function getAllTransactions(): Promise<Transaction[]> {
	const response = await fetch(`${API_BASE_URL}/transactions`);

	if (!response.ok) {
		throw new Error(`HTTP ${response.status}`);
	}

	return response.json();
}

export async function getAccountBalance(accountId: string): Promise<Account> {
	const response = await fetch(`${API_BASE_URL}/accounts/${accountId}`);

	if (!response.ok) {
		throw new Error(`HTTP ${response.status}`);
	}

	return response.json();
}
