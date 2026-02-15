import { useCallback, useEffect, useState } from "react";
import "./App.css";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import { createTransaction, getAllTransactions } from "./services/api";
import type { Transaction, TransactionRequest } from "./types/transaction";

function App() {
	const [transactions, setTransactions] = useState<Transaction[]>([]);
	const [error, setError] = useState<string | null>(null);

	const loadTransactions = useCallback(async () => {
		try {
			const data = await getAllTransactions();
			// Sort by created_at descending (newest first)
			const sorted = data.sort(
				(a, b) =>
					new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
			);
			setTransactions(sorted);
			setError(null);
		} catch (err) {
			console.error("Failed to load transactions:", err);
			setError("Failed to load transactions");
		}
	}, []);

	useEffect(() => {
		loadTransactions();
	}, [loadTransactions]);

	const handleSubmit = async (request: TransactionRequest) => {
		const newTransaction = await createTransaction(request);
		// Add new transaction to the top of the list
		setTransactions((prev) => [newTransaction, ...prev]);
	};

	return (
		<div className="App">
			<div className="app-container">
				<div className="app-header">
					<h1>Transaction Management</h1>
				</div>
				{error && (
					<div className="error-message">
						Error: {error}
					</div>
				)}
				<TransactionForm onSubmit={handleSubmit} />
				<TransactionList transactions={transactions} />
			</div>
		</div>
	);
}

export default App;

