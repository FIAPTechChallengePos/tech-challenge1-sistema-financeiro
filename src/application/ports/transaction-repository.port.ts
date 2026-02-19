/**
 * Camada de Aplicação - Portas (interfaces)
 * Contratos que a infraestrutura implementa. Inversão de dependência.
 */

import type {
  Transaction,
  CreateTransactionData,
} from "../../domain/entities/transaction.entity";

export interface ITransactionRepository {
  findAll(): Promise<Transaction[]>;
  findById(id: string): Promise<Transaction | null>;
  create(data: CreateTransactionData | import("../../domain/entities/transaction.entity").Transaction): Promise<Transaction>;
  update(id: string, data: Partial<Transaction>): Promise<Transaction | null>;
  delete(id: string): Promise<boolean>;
}
