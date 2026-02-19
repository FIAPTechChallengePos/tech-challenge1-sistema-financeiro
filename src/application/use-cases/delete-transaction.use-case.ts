/**
 * Camada de Aplicação - Caso de uso: Deletar transação
 */

import type { ITransactionRepository } from "../ports/transaction-repository.port";

export class DeleteTransactionUseCase {
  constructor(private readonly repository: ITransactionRepository) {}

  async execute(id: string): Promise<boolean> {
    return this.repository.delete(id);
  }
}
