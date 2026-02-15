import { randomUUID } from "node:crypto";
import type { Account, Transaction, TransactionRequest } from "../models/types";

// In-memory data store
const transactions: Transaction[] = [];

export function createTransaction(
	request: TransactionRequest,
): Transaction {
	const transaction: Transaction = {
		transaction_id: randomUUID(),
		account_id: request.account_id,
		amount: request.amount,
		created_at: new Date().toISOString(),
	};

	transactions.push(transaction);
	return transaction;
}

export function getAllTransactions(): Transaction[] {
	return [...transactions];
}

export function getTransactionById(
	transactionId: string,
): Transaction | undefined {
	return transactions.find((t) => t.transaction_id === transactionId);
}

export function getAccountBalance(accountId: string): Account | undefined {
	const accountTransactions = transactions.filter(
		(t) => t.account_id === accountId,
	);

	if (accountTransactions.length === 0) {
		return undefined;
	}

	const balance = accountTransactions.reduce(
		(sum, transaction) => sum + transaction.amount,
		0,
	);

	return {
		account_id: accountId,
		balance,
	};
}
