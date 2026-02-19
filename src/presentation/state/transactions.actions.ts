/**
 * Camada de Apresentação - Tipos de estado e ações (State Management)
 * Define o formato do estado de transações e as ações do reducer.
 */

import type { Transaction, TransactionFilters, TransactionStats } from "../../domain/entities/transaction.entity";

export interface TransactionsState {
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  filters: TransactionFilters;
  loading: boolean;
  error: string | null;
  balance: number;
  stats: TransactionStats | null;
}

export type TransactionsAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "SET_TRANSACTIONS"; payload: Transaction[] }
  | { type: "SET_FILTERS"; payload: Partial<TransactionFilters> }
  | { type: "CLEAR_FILTERS" }
  | { type: "ADD_TRANSACTION"; payload: Transaction }
  | { type: "UPDATE_TRANSACTION"; payload: { id: string; data: Partial<Transaction> } }
  | { type: "DELETE_TRANSACTION"; payload: string };
