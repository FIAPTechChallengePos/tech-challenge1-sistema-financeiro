/**
 * Camada de Apresentação - Reducer de transações
 * State Management: reducer puro que aplica filtros e deriva balance/stats.
 */

import type { Transaction, TransactionFilters } from "../../domain/entities/transaction.entity";
import { calculateBalance, calculateTransactionStats } from "../../domain/services/transaction-domain.service";
import type { TransactionsAction, TransactionsState } from "./transactions.actions";

function applyFilters(transactions: Transaction[], filters: TransactionFilters): Transaction[] {
  let list = [...transactions];
  if (filters.type) list = list.filter((t) => t.type === filters.type);
  if (filters.startDate) list = list.filter((t) => new Date(t.date) >= filters.startDate!);
  if (filters.endDate) list = list.filter((t) => new Date(t.date) <= filters.endDate!);
  if (filters.minAmount !== undefined) list = list.filter((t) => t.amount >= filters.minAmount!);
  if (filters.maxAmount !== undefined) list = list.filter((t) => t.amount <= filters.maxAmount!);
  return list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

const initialState: TransactionsState = {
  transactions: [],
  filteredTransactions: [],
  filters: {},
  loading: true,
  error: null,
  balance: 0,
  stats: null,
};

export function transactionsReducer(state: TransactionsState, action: TransactionsAction): TransactionsState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "SET_TRANSACTIONS": {
      const filtered = applyFilters(action.payload, state.filters);
      return {
        ...state,
        transactions: action.payload,
        filteredTransactions: filtered,
        loading: false,
        error: null,
        balance: calculateBalance(filtered),
        stats: calculateTransactionStats(filtered),
      };
    }
    case "SET_FILTERS": {
      const filters = { ...state.filters, ...action.payload };
      const filtered = applyFilters(state.transactions, filters);
      return {
        ...state,
        filters,
        filteredTransactions: filtered,
        balance: calculateBalance(filtered),
        stats: calculateTransactionStats(filtered),
      };
    }
    case "CLEAR_FILTERS": {
      const filtered = applyFilters(state.transactions, {});
      return {
        ...state,
        filters: {},
        filteredTransactions: filtered,
        balance: calculateBalance(filtered),
        stats: calculateTransactionStats(filtered),
      };
    }
    case "ADD_TRANSACTION": {
      const transactions = [action.payload, ...state.transactions];
      const filtered = applyFilters(transactions, state.filters);
      return {
        ...state,
        transactions,
        filteredTransactions: filtered,
        balance: calculateBalance(filtered),
        stats: calculateTransactionStats(filtered),
      };
    }
    case "UPDATE_TRANSACTION": {
      const transactions = state.transactions.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload.data } : t
      );
      const filtered = applyFilters(transactions, state.filters);
      return {
        ...state,
        transactions,
        filteredTransactions: filtered,
        balance: calculateBalance(filtered),
        stats: calculateTransactionStats(filtered),
      };
    }
    case "DELETE_TRANSACTION": {
      const transactions = state.transactions.filter((t) => t.id !== action.payload);
      const filtered = applyFilters(transactions, state.filters);
      return {
        ...state,
        transactions,
        filteredTransactions: filtered,
        balance: calculateBalance(filtered),
        stats: calculateTransactionStats(filtered),
      };
    }
    default:
      return state;
  }
}

export { initialState };
