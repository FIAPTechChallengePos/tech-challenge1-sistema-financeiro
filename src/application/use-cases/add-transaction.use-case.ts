/**
 * Camada de Aplicação - Caso de uso: Adicionar transação
 */

import type { ITransactionRepository } from "../ports/transaction-repository.port";
import type { CreateTransactionData } from "../../domain/entities/transaction.entity";

export class AddTransactionUseCase {
  constructor(private readonly repository: ITransactionRepository) {}

  async execute(data: CreateTransactionData) {
    return this.repository.create(data);
  }
}
