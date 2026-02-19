/**
 * Camada de Domínio - Usuário (autenticação)
 */

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthSession {
  user: User;
  token: string;
  expiresAt: number;
}
