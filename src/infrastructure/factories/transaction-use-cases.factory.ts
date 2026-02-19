/**
 * Infraestrutura - Composition Root / Factory
 * Monta repositório e casos de uso (injeção de dependência).
 * A apresentação depende apenas das interfaces (portas); a infraestrutura instancia as implementações.
 */

import type { ITransactionRepository } from "../../application/ports/transaction-repository.port";
import { ListTransactionsUseCase } from "../../application/use-cases/list-transactions.use-case";
import { AddTransactionUseCase } from "../../application/use-cases/add-transaction.use-case";
import { UpdateTransactionUseCase } from "../../application/use-cases/update-transaction.use-case";
import { DeleteTransactionUseCase } from "../../application/use-cases/delete-transaction.use-case";
import { TransactionMemoryRepository } from "../repositories/transaction-memory.repository";

export interface TransactionUseCases {
  list: ListTransactionsUseCase;
  add: AddTransactionUseCase;
  update: UpdateTransactionUseCase;
  delete: DeleteTransactionUseCase;
}

export function createTransactionUseCases(repository?: ITransactionRepository): TransactionUseCases {
  const repo = repository ?? new TransactionMemoryRepository();
  return {
    list: new ListTransactionsUseCase(repo),
    add: new AddTransactionUseCase(repo),
    update: new UpdateTransactionUseCase(repo),
    delete: new DeleteTransactionUseCase(repo),
  };
}

export function createTransactionRepository(): ITransactionRepository {
  return new TransactionMemoryRepository();
}
