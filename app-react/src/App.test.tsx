import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders transaction management heading", () => {
	render(<App />);
	const heading = screen.getByText(/transaction management/i);
	expect(heading).toBeInTheDocument();
});

test("renders transaction form inputs", () => {
	render(<App />);
	const accountInput = screen.getByPlaceholderText(/account id/i);
	const amountInput = screen.getByPlaceholderText(/amount/i);
	expect(accountInput).toBeInTheDocument();
	expect(amountInput).toBeInTheDocument();
});
