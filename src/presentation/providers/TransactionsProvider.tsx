/**
 * Camada de Apresentação - Provider de transações (State Management avançado)
 * Conecta a UI ao fluxo Clean Architecture: dispatch -> use cases -> repository.
 * Estado global via Context + useReducer; efeitos colaterais (I/O) delegados aos casos de uso.
 */

"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { Transaction, CreateTransactionData, TransactionFilters } from "../../domain/entities/transaction.entity";
import type { TransactionStats } from "../../domain/entities/transaction.entity";
import { transactionsReducer, initialState } from "../state/transactions.reducer";
import type { TransactionsState } from "../state/transactions.actions";
import { createTransactionUseCases } from "../../infrastructure/factories/transaction-use-cases.factory";

export interface TransactionsContextValue extends TransactionsState {
  addTransaction: (data: CreateTransactionData) => Promise<void>;
  updateTransaction: (id: string, data: Partial<Transaction>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  setFilters: (filters: Partial<TransactionFilters>) => void;
  clearFilters: () => void;
  refresh: () => Promise<void>;
}

const TransactionsContext = createContext<TransactionsContextValue | null>(null);

export function TransactionsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(transactionsReducer, initialState);

  const useCases = useMemo(() => createTransactionUseCases(), []);

  const loadTransactions = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_ERROR", payload: null });
    try {
      const list = await useCases.list.execute();
      dispatch({ type: "SET_TRANSACTIONS", payload: list });
    } catch (e) {
      dispatch({ type: "SET_ERROR", payload: e instanceof Error ? e.message : "Erro ao carregar transações" });
      dispatch({ type: "SET_TRANSACTIONS", payload: [] });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, [useCases.list]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const addTransaction = useCallback(
    async (data: CreateTransactionData) => {
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });
      try {
        const created = await useCases.add.execute(data);
        dispatch({ type: "ADD_TRANSACTION", payload: created });
      } catch (e) {
        const message = e instanceof Error ? e.message : "Erro ao adicionar transação";
        dispatch({ type: "SET_ERROR", payload: message });
        throw e;
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    },
    [useCases.add]
  );

  const updateTransaction = useCallback(
    async (id: string, data: Partial<Transaction>) => {
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });
      try {
        const updated = await useCases.update.execute(id, data);
        if (updated) dispatch({ type: "UPDATE_TRANSACTION", payload: { id, data: updated } });
      } catch (e) {
        const message = e instanceof Error ? e.message : "Erro ao atualizar transação";
        dispatch({ type: "SET_ERROR", payload: message });
        throw e;
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    },
    [useCases.update]
  );

  const deleteTransaction = useCallback(
    async (id: string) => {
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });
      try {
        await useCases.delete.execute(id);
        dispatch({ type: "DELETE_TRANSACTION", payload: id });
      } catch (e) {
        const message = e instanceof Error ? e.message : "Erro ao deletar transação";
        dispatch({ type: "SET_ERROR", payload: message });
        throw e;
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    },
    [useCases.delete]
  );

  const setFilters = useCallback((filters: Partial<TransactionFilters>) => {
    dispatch({ type: "SET_FILTERS", payload: filters });
  }, []);

  const clearFilters = useCallback(() => {
    dispatch({ type: "CLEAR_FILTERS" });
  }, []);

  const value = useMemo<TransactionsContextValue>(
    () => ({
      ...state,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      setFilters,
      clearFilters,
      refresh: loadTransactions,
    }),
    [
      state,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      setFilters,
      clearFilters,
      loadTransactions,
    ]
  );

  return <TransactionsContext.Provider value={value}>{children}</TransactionsContext.Provider>;
}

export function useTransactionsContext(): TransactionsContextValue {
  const ctx = useContext(TransactionsContext);
  if (!ctx) {
    throw new Error("useTransactionsContext must be used within TransactionsProvider");
  }
  return ctx;
}
