/**
 * Camada de Domínio - Entidades
 * Regras e tipos puros do negócio. Sem dependências de framework ou infraestrutura.
 */

export type TransactionType = "credito" | "debito" | "emprestimo";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: string | Date;
  category?: string;
}

export interface CreateTransactionData {
  type: TransactionType;
  amount: number;
  description: string;
  category?: string;
}

export interface TransactionFilters {
  type?: TransactionType;
  startDate?: Date;
  endDate?: Date;
  minAmount?: number;
  maxAmount?: number;
}

export interface TransactionStats {
  totalCredit: number;
  totalDebit: number;
  totalLoan: number;
  balance: number;
  transactionCount: number;
}
