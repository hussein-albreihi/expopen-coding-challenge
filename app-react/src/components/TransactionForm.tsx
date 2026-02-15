import { useState } from "react";
import type { TransactionRequest } from "../types/transaction";
import { isValidInteger, isValidUUID } from "../utils/validators";

interface TransactionFormProps {
	onSubmit: (request: TransactionRequest) => Promise<void>;
}

export default function TransactionForm({ onSubmit }: TransactionFormProps) {
	const [accountId, setAccountId] = useState("");
	const [amount, setAmount] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);

		// Validate inputs
		if (!isValidUUID(accountId)) {
			setError("Account ID must be a valid UUID");
			return;
		}

		if (!isValidInteger(amount)) {
			setError("Amount must be a valid integer");
			return;
		}

		setIsSubmitting(true);

		try {
			await onSubmit({
				account_id: accountId.trim(),
				amount: Number(amount),
			});

			// Clear form on success
			setAccountId("");
			setAmount("");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to create transaction");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="form-container">
			<h2>Create Transaction</h2>
			<form onSubmit={handleSubmit}>
				<div className="form-group">
					<input
						data-type="account-id"
						type="text"
						placeholder="Account ID (UUID)"
						value={accountId}
						onChange={(e) => setAccountId(e.target.value)}
						className="form-input"
						disabled={isSubmitting}
					/>
					<input
						data-type="amount"
						type="text"
						placeholder="Amount (integer)"
						value={amount}
						onChange={(e) => setAmount(e.target.value)}
						className="form-input"
						disabled={isSubmitting}
						style={{ flex: "0 1 200px" }}
					/>
					<input
						data-type="transaction-submit"
						type="submit"
						value={isSubmitting ? "Submitting..." : "Submit"}
						className="submit-button"
						disabled={isSubmitting}
					/>
				</div>
			</form>
			{error && (
				<div className="form-error">
					{error}
				</div>
			)}
		</div>
	);
}
