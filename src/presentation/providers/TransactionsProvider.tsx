/**
 * Camada de Apresentação - Provider de transações
 * Inclui: cache (stale-while-revalidate), deduplicação de requisições e atualizações otimistas.
 */

"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import type {
  Transaction,
  CreateTransactionData,
  TransactionFilters,
} from "../../domain/entities/transaction.entity";
import type { TransactionStats } from "../../domain/entities/transaction.entity";
import { transactionsReducer, initialState } from "../state/transactions.reducer";
import type { TransactionsState } from "../state/transactions.actions";
import { createTransactionUseCases } from "../../infrastructure/factories/transaction-use-cases.factory";
import { createMemoryCache } from "../../shared/utils/cache";

export interface TransactionsContextValue extends TransactionsState {
  addTransaction: (data: CreateTransactionData) => Promise<void>;
  updateTransaction: (id: string, data: Partial<Transaction>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  setFilters: (filters: Partial<TransactionFilters>) => void;
  clearFilters: () => void;
  refresh: () => Promise<void>;
}

const TransactionsContext = createContext<TransactionsContextValue | null>(null);

const CACHE_MAX_AGE = 2 * 60 * 1000;
const CACHE_MAX_STALE = 10 * 60 * 1000;

const transactionsCache = createMemoryCache<Transaction[]>({
  maxAge: CACHE_MAX_AGE,
  maxStale: CACHE_MAX_STALE,
});

let loadPromise: Promise<void> | null = null;

export function TransactionsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(transactionsReducer, initialState);
  const useCases = useMemo(() => createTransactionUseCases(), []);
  const rollbackRef = useRef<{ type: "delete" | "update"; payload: Transaction } | null>(null);

  const loadTransactions = useCallback(async () => {
    const doLoad = async (): Promise<void> => {
      try {
        const list = await useCases.list.execute();
        dispatch({ type: "SET_TRANSACTIONS", payload: list });
        transactionsCache.set(list);
      } catch (e) {
        dispatch({
          type: "SET_ERROR",
          payload: e instanceof Error ? e.message : "Erro ao carregar transações",
        });
        dispatch({ type: "SET_TRANSACTIONS", payload: [] });
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
        loadPromise = null;
      }
    };

    const cached = transactionsCache.get();
    if (cached !== null) {
      dispatch({ type: "SET_LOADING", payload: false });
      dispatch({ type: "SET_TRANSACTIONS", payload: cached });
      if (!transactionsCache.isFresh() && !loadPromise) {
        loadPromise = doLoad();
      }
      if (loadPromise) await loadPromise;
      return;
    }

    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_ERROR", payload: null });
    if (loadPromise) {
      await loadPromise;
      return;
    }
    loadPromise = doLoad();
    await loadPromise;
  }, [useCases.list]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const addTransaction = useCallback(
    async (data: CreateTransactionData) => {
      dispatch({ type: "SET_ERROR", payload: null });
      try {
        const created = await useCases.add.execute(data);
        dispatch({ type: "ADD_TRANSACTION", payload: created });
        const next = [created, ...state.transactions];
        transactionsCache.set(next);
      } catch (e) {
        const message = e instanceof Error ? e.message : "Erro ao adicionar transação";
        dispatch({ type: "SET_ERROR", payload: message });
        throw e;
      }
    },
    [useCases.add, state.transactions]
  );

  const updateTransaction = useCallback(
    async (id: string, data: Partial<Transaction>) => {
      const previous = state.transactions.find((t) => t.id === id);
      if (!previous) return;

      dispatch({ type: "SET_ERROR", payload: null });
      dispatch({ type: "UPDATE_TRANSACTION", payload: { id, data: { ...previous, ...data } } });
      rollbackRef.current = { type: "update", payload: previous };

      try {
        const updated = await useCases.update.execute(id, data);
        if (updated) {
          dispatch({ type: "UPDATE_TRANSACTION", payload: { id, data: updated } });
          const next = state.transactions.map((t) => (t.id === id ? updated : t));
          transactionsCache.set(next);
        }
      } catch (e) {
        dispatch({ type: "UPDATE_TRANSACTION", payload: { id, data: previous } });
        dispatch({
          type: "SET_ERROR",
          payload: e instanceof Error ? e.message : "Erro ao atualizar transação",
        });
        throw e;
      } finally {
        rollbackRef.current = null;
      }
    },
    [useCases.update, state.transactions]
  );

  const deleteTransaction = useCallback(
    async (id: string) => {
      const previous = state.transactions.find((t) => t.id === id);
      if (!previous) return;

      dispatch({ type: "SET_ERROR", payload: null });
      dispatch({ type: "DELETE_TRANSACTION", payload: id });
      const next = state.transactions.filter((t) => t.id !== id);
      transactionsCache.set(next);
      rollbackRef.current = { type: "delete", payload: previous };

      try {
        await useCases.delete.execute(id);
      } catch (e) {
        dispatch({ type: "ADD_TRANSACTION", payload: previous });
        transactionsCache.set(state.transactions);
        dispatch({
          type: "SET_ERROR",
          payload: e instanceof Error ? e.message : "Erro ao deletar transação",
        });
        throw e;
      } finally {
        rollbackRef.current = null;
      }
    },
    [useCases.delete, state.transactions]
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

  return (
    <TransactionsContext.Provider value={value}>{children}</TransactionsContext.Provider>
  );
}

export function useTransactionsContext(): TransactionsContextValue {
  const ctx = useContext(TransactionsContext);
  if (!ctx) {
    throw new Error("useTransactionsContext must be used within TransactionsProvider");
  }
  return ctx;
}

export function invalidateTransactionsCache(): void {
  transactionsCache.invalidate();
}
