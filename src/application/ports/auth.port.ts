/**
 * Camada de Aplicação - Autenticação
 */

import type { User, AuthSession } from "../../domain/entities/user.entity";

export interface IAuthService {
  login(email: string, password: string): Promise<AuthSession | null>;
  validateToken(token: string): Promise<User | null>;
}
