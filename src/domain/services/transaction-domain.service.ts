/**
 * Camada de Domínio - Serviços de domínio (lógica pura)
 * Sem I/O, sem React, sem frameworks. Apenas regras de negócio.
 */

import type { Transaction, TransactionStats } from "../entities/transaction.entity";

export function generateTransactionId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function calculateBalance(transactions: Transaction[]): number {
  return transactions.reduce((balance, transaction) => {
    switch (transaction.type) {
      case "credito":
        return balance + transaction.amount;
      case "debito":
        return balance - transaction.amount;
      case "emprestimo":
        return balance + transaction.amount;
      default:
        return balance;
    }
  }, 0);
}

export function calculateTransactionStats(transactions: Transaction[]): TransactionStats {
  const totalCredit = transactions
    .filter((t) => t.type === "credito")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalDebit = transactions
    .filter((t) => t.type === "debito")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalLoan = transactions
    .filter((t) => t.type === "emprestimo")
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    totalCredit,
    totalDebit,
    totalLoan,
    balance: calculateBalance(transactions),
    transactionCount: transactions.length,
  };
}
