/**
 * Camada de Aplicação - Caso de uso: Atualizar transação
 */

import type { ITransactionRepository } from "../ports/transaction-repository.port";
import type { Transaction } from "../../domain/entities/transaction.entity";

export class UpdateTransactionUseCase {
  constructor(private readonly repository: ITransactionRepository) {}

  async execute(id: string, data: Partial<Transaction>): Promise<Transaction | null> {
    return this.repository.update(id, data);
  }
}
