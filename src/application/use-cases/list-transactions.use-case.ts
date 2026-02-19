/**
 * Camada de Aplicação - Caso de uso: Listar transações
 */

import type { ITransactionRepository } from "../ports/transaction-repository.port";
import type { Transaction, TransactionFilters } from "../../domain/entities/transaction.entity";

export class ListTransactionsUseCase {
  constructor(private readonly repository: ITransactionRepository) {}

  async execute(filters?: TransactionFilters): Promise<Transaction[]> {
    let list = await this.repository.findAll();

    if (filters?.type) {
      list = list.filter((t) => t.type === filters.type);
    }
    if (filters?.startDate) {
      list = list.filter((t) => new Date(t.date) >= filters.startDate!);
    }
    if (filters?.endDate) {
      list = list.filter((t) => new Date(t.date) <= filters.endDate!);
    }
    if (filters?.minAmount !== undefined) {
      list = list.filter((t) => t.amount >= filters.minAmount!);
    }
    if (filters?.maxAmount !== undefined) {
      list = list.filter((t) => t.amount <= filters.maxAmount!);
    }

    return list.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }
}
