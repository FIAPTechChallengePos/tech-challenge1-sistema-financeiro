/**
 * Re-exporta tipos de transação do domínio para compatibilidade.
 * Prefira importar de @/domain/entities/transaction.entity ou do módulo de transações.
 */

export type {
  TransactionType,
  Transaction,
  CreateTransactionData,
  TransactionFilters,
  TransactionStats,
} from "../domain/entities/transaction.entity";
