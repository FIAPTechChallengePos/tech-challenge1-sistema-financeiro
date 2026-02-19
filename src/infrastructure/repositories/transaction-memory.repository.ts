/**
 * Camada de Infraestrutura - Implementação do repositório em memória
 * Implementa ITransactionRepository. Pode ser trocada por API/localStorage sem alterar domínio ou aplicação.
 */

import type { ITransactionRepository } from "../../application/ports/transaction-repository.port";
import type {
  Transaction,
  CreateTransactionData,
} from "../../domain/entities/transaction.entity";
import { generateTransactionId } from "../../domain/services/transaction-domain.service";

const initialData: Transaction[] = [
  { id: "1", type: "credito", amount: 2500, description: "Salário - Empresa XYZ", date: "2024-01-15T10:30:00Z", category: "Salário" },
  { id: "2", type: "debito", amount: 350.75, description: "Supermercado - Compras do mês", date: "2024-01-14T14:22:00Z", category: "Alimentação" },
  { id: "3", type: "credito", amount: 150, description: "Freelance - Projeto Web", date: "2024-01-13T16:45:00Z", category: "Freelance" },
  { id: "4", type: "debito", amount: 89.9, description: "Conta de Luz - Janeiro", date: "2024-01-12T09:15:00Z", category: "Utilidades" },
  { id: "5", type: "debito", amount: 45.5, description: "Uber - Transporte", date: "2024-01-11T18:30:00Z", category: "Transporte" },
  { id: "6", type: "credito", amount: 75, description: "Cashback - Cartão de Crédito", date: "2024-01-10T12:00:00Z", category: "Cashback" },
  { id: "7", type: "emprestimo", amount: 1000, description: "Empréstimo Pessoal - Banco ABC", date: "2024-01-09T11:20:00Z", category: "Empréstimo" },
  { id: "8", type: "debito", amount: 120, description: "Academia - Mensalidade", date: "2024-01-08T07:45:00Z", category: "Saúde" },
  { id: "9", type: "credito", amount: 300, description: "Venda - Produto Online", date: "2024-01-07T20:15:00Z", category: "Vendas" },
  { id: "10", type: "debito", amount: 25.9, description: "Netflix - Assinatura Mensal", date: "2024-01-06T23:59:00Z", category: "Entretenimento" },
  { id: "11", type: "debito", amount: 180, description: "Farmácia - Medicamentos", date: "2024-01-05T15:30:00Z", category: "Saúde" },
  { id: "12", type: "credito", amount: 500, description: "Dividendos - Investimentos", date: "2024-01-04T10:00:00Z", category: "Investimentos" },
  { id: "13", type: "debito", amount: 67.8, description: "Restaurante - Jantar", date: "2024-01-03T19:45:00Z", category: "Alimentação" },
  { id: "14", type: "debito", amount: 39.99, description: "Spotify - Assinatura Premium", date: "2024-01-02T08:20:00Z", category: "Entretenimento" },
  { id: "15", type: "credito", amount: 200, description: "Presente - Aniversário", date: "2024-01-01T16:30:00Z", category: "Presentes" },
];

export class TransactionMemoryRepository implements ITransactionRepository {
  private store: Transaction[] = [...initialData];

  async findAll(): Promise<Transaction[]> {
    return Promise.resolve([...this.store]);
  }

  async findById(id: string): Promise<Transaction | null> {
    return Promise.resolve(this.store.find((t) => t.id === id) ?? null);
  }

  async create(data: CreateTransactionData): Promise<Transaction> {
    const transaction: Transaction = {
      id: generateTransactionId(),
      ...data,
      date: new Date().toISOString(),
    };
    this.store = [transaction, ...this.store];
    return Promise.resolve(transaction);
  }

  async update(id: string, data: Partial<Transaction>): Promise<Transaction | null> {
    const index = this.store.findIndex((t) => t.id === id);
    if (index === -1) return Promise.resolve(null);
    this.store[index] = { ...this.store[index], ...data };
    return Promise.resolve(this.store[index]);
  }

  async delete(id: string): Promise<boolean> {
    const len = this.store.length;
    this.store = this.store.filter((t) => t.id !== id);
    return Promise.resolve(this.store.length < len);
  }
}
