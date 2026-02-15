import express, { type NextFunction, type Request, type Response } from "express";
import { AppError } from "../middleware/errorHandler";
import type { TransactionRequest } from "../models/types";
import * as transactionService from "../services/transactionService";
import {
	isValidUUID,
	validateTransactionRequest,
} from "../validators/validators";

const router = express.Router();

router.get("/ping", (req: Request, res: Response) => {
	res.send("pong");
});

// POST /transactions - Create a new transaction
router.post(
	"/transactions",
	(req: Request, res: Response, next: NextFunction) => {
		try {
			// Check Content-Type
			const contentType = req.get("Content-Type");
			if (!contentType || !contentType.includes("application/json")) {
				throw new AppError(415, "Content-Type must be application/json");
			}

			// Validate request body
			const validation = validateTransactionRequest(req.body);
			if (!validation.valid) {
				throw new AppError(400, validation.errors.join(", "));
			}

			// Create transaction
			const transactionRequest = req.body as TransactionRequest;
			const transaction =
				transactionService.createTransaction(transactionRequest);

			res.status(201).json(transaction);
		} catch (error) {
			next(error);
		}
	},
);

// GET /transactions - Get all transactions
router.get("/transactions", (req: Request, res: Response, next: NextFunction) => {
	try {
		const transactions = transactionService.getAllTransactions();
		res.status(200).json(transactions);
	} catch (error) {
		next(error);
	}
});

// GET /transactions/:transaction_id - Get a specific transaction
router.get(
	"/transactions/:transaction_id",
	(req: Request, res: Response, next: NextFunction) => {
		try {
			const { transaction_id } = req.params;

			// Validate UUID format
			if (!isValidUUID(transaction_id)) {
				throw new AppError(400, "transaction_id must be a valid UUID");
			}

			const transaction =
				transactionService.getTransactionById(transaction_id);

			if (!transaction) {
				throw new AppError(404, "Transaction not found");
			}

			res.status(200).json(transaction);
		} catch (error) {
			next(error);
		}
	},
);

// GET /accounts/:account_id - Get account balance
router.get(
	"/accounts/:account_id",
	(req: Request, res: Response, next: NextFunction) => {
		try {
			const { account_id } = req.params;

			// Validate UUID format
			if (!isValidUUID(account_id)) {
				throw new AppError(400, "account_id must be a valid UUID");
			}

			const account = transactionService.getAccountBalance(account_id);

			if (!account) {
				throw new AppError(404, "Account not found");
			}

			res.status(200).json(account);
		} catch (error) {
			next(error);
		}
	},
);

export default router;
