import { useEffect, useState } from "react";
import type { Transaction } from "../types/transaction";
import { getAccountBalance } from "../services/api";

interface TransactionListProps {
	transactions: Transaction[];
}

interface TransactionWithBalance extends Transaction {
	balance?: number;
}

export default function TransactionList({ transactions }: TransactionListProps) {
	const [transactionsWithBalances, setTransactionsWithBalances] = useState<
		TransactionWithBalance[]
	>([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		const fetchBalances = async () => {
			if (transactions.length === 0) {
				setTransactionsWithBalances([]);
				return;
			}

			setLoading(true);
			try {
				// Get the most recent transaction for each account
				const accountMostRecent = new Map<string, number>();
				
				transactions.forEach((transaction, index) => {
					if (!accountMostRecent.has(transaction.account_id)) {
						accountMostRecent.set(transaction.account_id, index);
					}
				});

				// Fetch balances for accounts with the most recent transaction
				const balances = new Map<string, number>();
				
				await Promise.all(
					Array.from(accountMostRecent.keys()).map(async (accountId) => {
						try {
							const account = await getAccountBalance(accountId);
							balances.set(accountId, account.balance);
						} catch (err) {
							console.error(`Failed to fetch balance for ${accountId}:`, err);
						}
					})
				);

				// Add balances to transactions
				const withBalances = transactions.map((transaction, index) => {
					const isMostRecent = accountMostRecent.get(transaction.account_id) === index;
					
					if (isMostRecent && balances.has(transaction.account_id)) {
						return {
							...transaction,
							balance: balances.get(transaction.account_id),
						};
					}
					
					return transaction;
				});

				setTransactionsWithBalances(withBalances);
			} catch (err) {
				console.error("Failed to fetch balances:", err);
				setTransactionsWithBalances(transactions);
			} finally {
				setLoading(false);
			}
		};

		fetchBalances();
	}, [transactions]);

	if (loading && transactions.length === 0) {
		return (
			<div className="transactions-container">
				<div className="empty-state">Loading transactions...</div>
			</div>
		);
	}

	if (transactionsWithBalances.length === 0) {
		return (
			<div className="transactions-container">
				<h2>Transaction History</h2>
				<div className="empty-state">
					No transactions yet. Create your first transaction above!
				</div>
			</div>
		);
	}

	return (
		<div className="transactions-container">
			<h2>Transaction History</h2>
			<div>
				{transactionsWithBalances.map((transaction) => (
					<div
						key={transaction.transaction_id}
						data-type="transaction"
						data-account-id={transaction.account_id}
						data-amount={transaction.amount}
						{...(transaction.balance !== undefined && {
							"data-balance": transaction.balance,
						})}
						className="transaction-item"
					>
						<div className="transaction-row">
							<span className="transaction-label">Account</span>
							<span className="transaction-value">{transaction.account_id}</span>
						</div>
						<div className="transaction-row">
							<span className="transaction-label">Amount</span>
							<span className={`transaction-value transaction-amount ${transaction.amount >= 0 ? 'positive' : 'negative'}`}>
								{transaction.amount >= 0 ? '+' : ''}{transaction.amount}
							</span>
						</div>
						{transaction.balance !== undefined && (
							<div className="transaction-row">
								<span className="transaction-label">Current Balance</span>
								<span className="transaction-value transaction-balance">
									{transaction.balance}
								</span>
							</div>
						)}
						<div className="transaction-date">
							{new Date(transaction.created_at).toLocaleString()}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
